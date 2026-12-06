#!/usr/bin/env node
/**
 * Generador determinista de la malla Low-Poly de Chelonia mydas.
 *
 * - Triangulación de Delaunay (Bowyer-Watson) propia, sin dependencias.
 * - Una triangulación independiente por región anatómica.
 * - Filtro point-in-polygon para eliminar triángulos "telaraña" en contornos
 *   cóncavos (centroide + puntos medios de aristas).
 * - Sombreado 3D real desde normales, luz cenital + rim-light ultravioleta.
 *
 * Uso: node scripts/generate-sea-turtle-mesh.mjs
 */
import { writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const OUTPUT = resolve(ROOT, 'src/components/animals/lowpoly/seaTurtleMesh.ts')

/* ------------------------------------------------------------------ */
/* Geometría base                                                      */
/* ------------------------------------------------------------------ */

const clamp = (value, min, max) => Math.min(max, Math.max(min, value))
const smoothstep = (edge0, edge1, value) => {
  const t = clamp((value - edge0) / (edge1 - edge0), 0, 1)
  return t * t * (3 - 2 * t)
}
const distance = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1])

function distanceToSegment(point, a, b) {
  const dx = b[0] - a[0]
  const dy = b[1] - a[1]
  const lengthSq = dx * dx + dy * dy
  if (lengthSq === 0) return distance(point, a)
  const t = clamp(((point[0] - a[0]) * dx + (point[1] - a[1]) * dy) / lengthSq, 0, 1)
  return distance(point, [a[0] + t * dx, a[1] + t * dy])
}

function distanceToPolyline(point, polyline) {
  let minimum = Infinity
  for (let i = 0; i < polyline.length - 1; i += 1) {
    minimum = Math.min(minimum, distanceToSegment(point, polyline[i], polyline[i + 1]))
  }
  return minimum
}

function distanceToPolygon(point, polygon) {
  let minimum = Infinity
  for (let i = 0; i < polygon.length; i += 1) {
    const next = (i + 1) % polygon.length
    minimum = Math.min(minimum, distanceToSegment(point, polygon[i], polygon[next]))
  }
  return minimum
}

function pointOnSegment(point, a, b, epsilon = 1e-6) {
  const cross = (point[0] - a[0]) * (b[1] - a[1]) - (point[1] - a[1]) * (b[0] - a[0])
  if (Math.abs(cross) > epsilon) return false
  const dot =
    (point[0] - a[0]) * (point[0] - b[0]) + (point[1] - a[1]) * (point[1] - b[1])
  return dot <= epsilon
}

function pointInPolygon(point, polygon) {
  let inside = false
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i, i += 1) {
    const a = polygon[i]
    const b = polygon[j]
    if (pointOnSegment(point, a, b)) return true
    const intersects =
      a[1] > point[1] !== b[1] > point[1] &&
      point[0] < ((b[0] - a[0]) * (point[1] - a[1])) / (b[1] - a[1]) + a[0]
    if (intersects) inside = !inside
  }
  return inside
}

const mirrorPoint = ([x, y]) => [x, 480 - y]
const mirrorPolygon = (polygon) => [
  ...polygon,
  ...polygon
    .slice(1, -1)
    .reverse()
    .map(mirrorPoint)
    .filter(([x, y]) => y !== 240 || x !== polygon[0][0]),
]

/* ------------------------------------------------------------------ */
/* Delaunay · Bowyer-Watson                                            */
/* ------------------------------------------------------------------ */

function circumcircle(a, b, c) {
  const d = 2 * (a.x * (b.y - c.y) + b.x * (c.y - a.y) + c.x * (a.y - b.y))
  if (Math.abs(d) < 1e-9) return null
  const a2 = a.x * a.x + a.y * a.y
  const b2 = b.x * b.x + b.y * b.y
  const c2 = c.x * c.x + c.y * c.y
  const x = (a2 * (b.y - c.y) + b2 * (c.y - a.y) + c2 * (a.y - b.y)) / d
  const y = (a2 * (c.x - b.x) + b2 * (a.x - c.x) + c2 * (b.x - a.x)) / d
  return { x, y, r2: (a.x - x) ** 2 + (a.y - y) ** 2 }
}

/** Delaunay Bowyer-Watson en JS puro (~80 líneas). */
function delaunay(rawPoints) {
  const points = rawPoints.map(([x, y], index) => ({ x, y, index }))
  const minX = Math.min(...points.map((p) => p.x))
  const maxX = Math.max(...points.map((p) => p.x))
  const minY = Math.min(...points.map((p) => p.y))
  const maxY = Math.max(...points.map((p) => p.y))
  const span = Math.max(maxX - minX, maxY - minY)
  const centerX = (minX + maxX) / 2
  const centerY = (minY + maxY) / 2
  const superSize = span * 24
  points.push(
    { x: centerX - superSize, y: centerY - superSize, super: true },
    { x: centerX + superSize, y: centerY - superSize, super: true },
    { x: centerX, y: centerY + superSize, super: true },
  )
  const result = [{ a: points.length - 3, b: points.length - 2, c: points.length - 1 }]
  result[0].circle = circumcircle(
    points[result[0].a],
    points[result[0].b],
    points[result[0].c],
  )

  for (let cursor = 0; cursor < points.length - 3; cursor += 1) {
    const point = points[cursor]
    const bad = result.filter((triangle) => {
      const circle = triangle.circle
      return circle && (point.x - circle.x) ** 2 + (point.y - circle.y) ** 2 <= circle.r2 + 1e-7
    })
    if (bad.length === 0) continue
    const edges = new Map()
    for (const triangle of bad) {
      for (const [a, b] of [
        [triangle.a, triangle.b],
        [triangle.b, triangle.c],
        [triangle.c, triangle.a],
      ]) {
        const key = a < b ? `${a}:${b}` : `${b}:${a}`
        if (edges.has(key)) edges.delete(key)
        else edges.set(key, [a, b])
      }
    }
    for (const triangle of bad) result.splice(result.indexOf(triangle), 1)
    for (const [a, b] of edges.values()) {
      const triangle = { a, b, c: cursor }
      triangle.circle = circumcircle(points[a], points[b], point)
      result.push(triangle)
    }
  }

  return result
    .filter((triangle) => triangle.a < rawPoints.length && triangle.b < rawPoints.length && triangle.c < rawPoints.length)
    .map((triangle) =>
      [triangle.a, triangle.b, triangle.c].map((index) => [rawPoints[index][0], rawPoints[index][1]]),
    )
}

function polygonArea(polygon) {
  let area = 0
  for (let index = 0; index < polygon.length; index += 1) {
    const [x1, y1] = polygon[index]
    const [x2, y2] = polygon[(index + 1) % polygon.length]
    area += x1 * y2 - x2 * y1
  }
  return Math.abs(area) / 2
}

function trianglesArea(triangles) {
  return triangles.reduce((sum, [a, b, c]) => {
    return sum + Math.abs((b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1])) / 2
  }, 0)
}

function triangulate(regionPoints, contour) {
  const unique = []
  const seen = new Set()
  for (const [x, y] of regionPoints) {
    const key = `${x.toFixed(3)}:${y.toFixed(3)}`
    if (seen.has(key)) continue
    seen.add(key)
    unique.push([x, y])
  }

  return delaunay(unique).filter(([a, b, c]) => {
    const area = Math.abs((b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1])) / 2
    if (area < 0.35) return false
    const centroid = [(a[0] + b[0] + c[0]) / 3, (a[1] + b[1] + c[1]) / 3]
    if (!pointInPolygon(centroid, contour)) return false
    return [[a, b], [b, c], [c, a]].every(([p, q]) =>
      pointInPolygon([(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], contour),
    )
  })
}

/* ------------------------------------------------------------------ */
/* Paleta Escama Cyber + sombreado                                     */
/* ------------------------------------------------------------------ */

const RAMP = ['#051612', '#061F18', '#0D3B2E', '#075B3D', '#0A8F5C', '#00DC82', '#34F5A8']
const ULTRAVIOLET = ['#6D28D9', '#A855F7']
const LIGHT = (() => {
  const vector = [-0.46, -0.3, 0.84]
  const length = Math.hypot(...vector)
  return vector.map((value) => value / length)
})()
const RIM = (() => {
  const vector = [0.56, 0.72, 0.24]
  const length = Math.hypot(...vector)
  return vector.map((value) => value / length)
})()
const VIEW = [0, 0, 1]
// La altura z es adimensional respecto al plano SVG; este factor convierte
// el relieve anatómico en pendientes con volumen visible.
const HEIGHT_SCALE = 24

const hexToRgb = (hex) => {
  const value = Number.parseInt(hex.slice(1), 16)
  return [(value >> 16) & 255, (value >> 8) & 255, value & 255]
}
const rgbToHex = (rgb) =>
  `#${rgb.map((channel) => Math.round(clamp(channel, 0, 255)).toString(16).padStart(2, '0')).join('')}`
const mixHex = (from, to, amount) => {
  const a = hexToRgb(from)
  const b = hexToRgb(to)
  return rgbToHex(a.map((channel, index) => channel + (b[index] - channel) * clamp(amount, 0, 1)))
}

function sampleRamp(t) {
  const value = clamp(t, 0, 1) * (RAMP.length - 1)
  const index = Math.min(RAMP.length - 2, Math.floor(value))
  return mixHex(RAMP[index], RAMP[index + 1], value - index)
}

function hash2d(x, y) {
  const value = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453
  return value - Math.floor(value)
}

function normalFromVertices(p1, p2, p3) {
  const u = [p2.x - p1.x, p2.y - p1.y, p2.z - p1.z]
  const v = [p3.x - p1.x, p3.y - p1.y, p3.z - p1.z]
  const normal = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]
  const length = Math.hypot(...normal)
  if (length < 1e-9) return [0, 0, 1]
  const unit = normal.map((component) => component / length)
  if (unit[2] < 0) unit.splice(0, 3, ...unit.map((component) => -component))
  return unit
}

function shadeFacet(vertices, part, edgeMask) {
  const normal = normalFromVertices(...vertices)
  const diffuse = Math.max(0, normal[0] * LIGHT[0] + normal[1] * LIGHT[1] + normal[2] * LIGHT[2])
  const half = LIGHT.map((component, index) => (component + VIEW[index]) / 2)
  const halfLength = Math.hypot(...half)
  const specular = Math.max(
    0,
    (normal[0] * half[0] + normal[1] * half[1] + normal[2] * half[2]) / halfLength,
  )
  const centroid = vertices.reduce(
    (sum, vertex) => [sum[0] + vertex.x / 3, sum[1] + vertex.y / 3, sum[2] + vertex.z / 3],
    [0, 0, 0],
  )
  const partBias = {
    shell: 0.02,
    frontFlippers: 0.055,
    hindFlippers: -0.04,
    tail: -0.03,
    head: 0.03,
  }[part]
  const light = clamp(0.3 + diffuse * 0.64 + specular ** 28 * 0.2 + partBias, 0.28, 1)
  let color = sampleRamp(light)

  if (edgeMask > 0) {
    const rimFacing = Math.max(
      0,
      normal[0] * RIM[0] + normal[1] * RIM[1] + normal[2] * RIM[2],
    )
    const slope = clamp(1 - normal[2], 0, 1)
    const rim = edgeMask * smoothstep(0.05, 0.46, slope) * (0.3 + rimFacing * 0.7)
    if (rim > 0.01) {
      const accent = mixHex(ULTRAVIOLET[0], ULTRAVIOLET[1], clamp(rim * 1.5, 0, 1))
      color = mixHex(color, accent, clamp(rim * 0.66, 0, 0.66))
    }
  }

  const variation = 1 + (hash2d(centroid[0], centroid[1]) - 0.5) * 0.08
  return rgbToHex(hexToRgb(color).map((channel) => channel * variation))
}

/* ------------------------------------------------------------------ */
/* Anatomía                                                            */
/* ------------------------------------------------------------------ */

const SHELL_TOP = [
  [158, 240],
  [130, 226],
  [108, 206],
  [102, 184],
  [108, 162],
  [126, 142],
  [152, 126],
  [184, 114],
  [222, 106],
  [262, 102],
  [302, 102],
  [340, 106],
  [374, 116],
  [404, 132],
  [428, 152],
  [444, 176],
  [452, 202],
  [454, 240],
]
const SHELL_CONTOUR = mirrorPolygon(SHELL_TOP)
const SHELL_CENTER = [300, 240]
const VERTEBRAL = [190, 236, 282, 328, 374].map((x) => [x, 240])
const VERTEBRAL_GROOVES = [213, 259, 305, 351].map((x) => [x, 240])
const COSTAL = [
  [214, 184],
  [268, 168],
  [322, 164],
  [374, 178],
]
const COSTAL_GROOVES = [
  [196, 206],
  [249, 204],
  [303, 204],
  [357, 206],
]
const SHELL_POINTS = [
  ...SHELL_TOP,
  // Anillo marginal interior (bisel).
  [142, 218], [124, 196], [128, 172], [146, 150], [174, 132], [210, 120],
  [252, 114], [296, 112], [338, 118], [378, 132], [414, 158],
  // Centros de las 5 placas vertebrales y sus surcos.
  ...VERTEBRAL,
  ...VERTEBRAL_GROOVES,
  // Centros de los 4 pares de placas costales y sus surcos.
  ...COSTAL,
  ...COSTAL_GROOVES,
]

const FRONT_FLIPPER = [
  [420, 202], [446, 190], [474, 166], [492, 136], [501, 102], [497, 68],
  [481, 38], [454, 18], [420, 10], [386, 18], [360, 34], [372, 58],
  [390, 86], [398, 116], [402, 146], [408, 176], [416, 196],
]
const FRONT_FLIPPER_POINTS = [
  ...FRONT_FLIPPER,
  // Fila de escamas grandes del borde de ataque.
  [468, 148], [486, 116], [488, 82], [470, 48], [438, 28],
  // Facetas más finas hacia el borde de fuga.
  [424, 112], [432, 146], [434, 80],
]
const FRONT_LEADING_EDGE = [
  [446, 190], [474, 166], [492, 136], [501, 102], [497, 68], [481, 38], [454, 18], [420, 10], [386, 18],
]
const FRONT_TRAILING_EDGE = [
  [360, 34], [372, 58], [390, 86], [398, 116], [402, 146], [408, 176], [416, 196],
]

const HIND_FLIPPER = [
  [214, 212], [180, 194], [144, 170], [104, 144], [70, 116], [42, 112],
  [44, 144], [64, 172], [98, 200], [146, 222],
]
const HIND_FLIPPER_POINTS = [...HIND_FLIPPER, [120, 190], [80, 164]]
const HIND_LEADING_EDGE = [
  [180, 194], [144, 170], [104, 144], [70, 116],
]
const HIND_TRAILING_EDGE = [
  [42, 112], [44, 144], [64, 172], [98, 200], [146, 222],
]

const TAIL_TOP = [
  [168, 240], [164, 230], [138, 228], [108, 234], [78, 240],
]

const HEAD_TOP = [
  [430, 240], [434, 224], [448, 210], [470, 202], [496, 198],
  [520, 198], [540, 204], [554, 213], [564, 226], [568, 240],
]
const HEAD_CONTOUR = mirrorPolygon(HEAD_TOP)
const HEAD_POINTS = [...HEAD_TOP, [493, 221]]

const EYES = [
  [518, 214],
  [518, 266],
]

/* ------------------------------------------------------------------ */
/* Alturas z(x, y)                                                     */
/* ------------------------------------------------------------------ */

function shellHeight(x, y) {
  const edge = distanceToPolygon([x, y], SHELL_CONTOUR)
  const bevel = smoothstep(2, 34, edge)
  const nx = (x - SHELL_CENTER[0]) / 160
  const ny = (y - SHELL_CENTER[1]) / 142
  const dome = Math.max(0, 1 - nx * nx * 0.92 - ny * ny * 0.92)
  let z = 0.16 + bevel * (0.38 + dome * 1.32)
  const bump = (cx, cy, radius, height) =>
    height * Math.exp(-((x - cx) ** 2 + (y - cy) ** 2) / (radius * radius)) * bevel
  for (const [cx, cy] of VERTEBRAL) z += bump(cx, cy, 28, 0.48)
  for (const [cx, cy] of COSTAL) z += bump(cx, cy, 30, 0.38)
  for (const [cx, cy] of VERTEBRAL_GROOVES) {
    z -= 0.34 * Math.exp(-((x - cx) ** 2 + (y - cy) ** 2) / 150) * bevel
  }
  for (const [cx, cy] of COSTAL_GROOVES) {
    z -= 0.22 * Math.exp(-((x - cx) ** 2 + (y - cy) ** 2) / 180) * bevel
  }
  return z
}

function flipperHeight(x, y, leadingEdge, trailingEdge, thickness) {
  const toLeading = distanceToPolyline([x, y], leadingEdge)
  const toTrailing = distanceToPolyline([x, y], trailingEdge)
  const chord = toLeading + toTrailing
  const thicknessRatio = chord < 1e-6 ? 0.5 : toTrailing / chord
  return 0.1 + thickness * thicknessRatio
}

function headHeight(x, y) {
  const edge = distanceToPolygon([x, y], HEAD_CONTOUR)
  const bevel = smoothstep(1, 17, edge)
  const dy = Math.abs(y - 240)
  const crest = 0.36 * Math.exp(-(dy * dy) / 230) * smoothstep(438, 470, x) * (1 - smoothstep(560, 584, x))
  const dome = 0.62 * Math.exp(-(((x - 504) / 58) ** 2) - (((y - 240) / 31) ** 2))
  return 0.24 + bevel * (0.36 + dome) + crest
}

const tailHeight = (x, y) =>
  0.22 + 0.38 * Math.exp(-Math.abs(y - 240) / 12) * smoothstep(80, 170, x)

/* ------------------------------------------------------------------ */
/* Construcción de mallas                                              */
/* ------------------------------------------------------------------ */

const round = (value) => Math.round(value * 100) / 100
const formatPoint = (vertex) => `${round(vertex.x)} ${round(vertex.y)}`
const formatPoints = (vertices) => vertices.map(formatPoint).join(' ')

function makeFacet(vertices, part, edgeMask) {
  return { points: formatPoints(vertices), fill: shadeFacet(vertices, part, edgeMask) }
}

/** Simetriza el conjunto de puntos respecto a y = 240 sin duplicar la columna. */
function symmetrize(points) {
  const result = []
  for (const [x, y] of points) {
    result.push([x, y])
    if (Math.abs(y - 240) > 1e-6) result.push([x, 480 - y])
  }
  return result
}

function validateCoverage(name, triangles, contour) {
  const coverage = trianglesArea(triangles) / polygonArea(contour)
  if (coverage < 0.999) {
    console.error(`Cobertura incompleta en ${name}: ${(coverage * 100).toFixed(2)}%`)
    process.exitCode = 1
  }
}

function buildRegion(part, contour, points, height, heightScale = HEIGHT_SCALE) {
  const triangles = triangulate(symmetrize(points), contour)
  validateCoverage(part, triangles, contour)
  const faces = triangles.map((triangle) => {
    const vertices = triangle.map(([x, y]) => ({ x, y, z: height(x, y) * heightScale }))
    const centroid = [
      vertices.reduce((sum, vertex) => sum + vertex.x, 0) / 3,
      vertices.reduce((sum, vertex) => sum + vertex.y, 0) / 3,
    ]
    const edgeMask =
      part === 'head'
        ? 0
        : 1 - smoothstep(3, part === 'shell' ? 38 : 20, distanceToPolygon(centroid, contour))
    return makeFacet(vertices, part, edgeMask)
  })
  return { faces }
}

function buildFlipper(part, outline, points, leadingEdge, trailingEdge, thickness, heightScale) {
  const triangles = triangulate(points, outline)
  validateCoverage(part, triangles, outline)
  const faces = []
  for (const triangle of triangles) {
    const vertices = triangle.map(([x, y]) => ({
      x,
      y,
      z: flipperHeight(x, y, leadingEdge, trailingEdge, thickness) * heightScale,
    }))
    const centroid = [
      vertices.reduce((sum, vertex) => sum + vertex.x, 0) / 3,
      vertices.reduce((sum, vertex) => sum + vertex.y, 0) / 3,
    ]
    const edgeMask = 1 - smoothstep(2, 22, distanceToPolygon(centroid, outline))
    faces.push(makeFacet(vertices, part, edgeMask))
    const mirrored = vertices.map((vertex) => ({ ...vertex, y: 480 - vertex.y }))
    faces.push(makeFacet(mirrored, part, edgeMask))
  }
  return { faces }
}

// Materiales oculares con color fijo, superpuestos al cráneo.
function makeFixedFacet(vertices, fill) {
  return {
    points: vertices.map(([x, y]) => `${round(x)} ${round(y)}`).join(' '),
    fill,
  }
}

function eyeGroup([cx, cy]) {
  const top = [cx, cy - 11]
  const right = [cx + 11, cy]
  const bottom = [cx, cy + 11]
  const left = [cx - 11, cy]
  const center = [cx, cy]
  const facets = [
    [left, top, center],
    [top, right, center],
    [left, bottom, right],
  ].map((triangle) => makeFixedFacet(triangle, '#A855F7'))
  facets.push(
    makeFixedFacet(
      [[cx - 3.6, cy + 3.2], [cx + 3.8, cy + 2.2], [cx, cy - 4.2]],
      '#090B10',
    ),
  )
  facets.push(
    makeFixedFacet(
      [[cx - 3, cy - 3.2], [cx + 0.6, cy - 2.2], [cx - 2.3, cy + 0.2]],
      '#FFFFFF',
    ),
  )
  return facets
}

const hind = buildFlipper(
  'hindFlippers',
  HIND_FLIPPER,
  HIND_FLIPPER_POINTS,
  HIND_LEADING_EDGE,
  HIND_TRAILING_EDGE,
  0.62,
  34,
)

const front = buildFlipper(
  'frontFlippers',
  FRONT_FLIPPER,
  FRONT_FLIPPER_POINTS,
  FRONT_LEADING_EDGE,
  FRONT_TRAILING_EDGE,
  0.9,
  40,
)

const tail = buildRegion('tail', mirrorPolygon(TAIL_TOP), TAIL_TOP, tailHeight, 22)

const shell = buildRegion('shell', SHELL_CONTOUR, SHELL_POINTS, shellHeight, 46)

const headBase = buildRegion('head', HEAD_CONTOUR, HEAD_POINTS, headHeight, 40)
const head = {
  faces: [...headBase.faces, ...EYES.flatMap(eyeGroup)],
}

const mesh = {
  hindFlippers: hind.faces,
  frontFlippers: front.faces,
  tail: tail.faces,
  shell: shell.faces,
  head: head.faces,
}
const counts = Object.fromEntries(Object.entries(mesh).map(([part, faces]) => [part, faces.length]))
const total = Object.values(counts).reduce((sum, count) => sum + count, 0)

/* ------------------------------------------------------------------ */
/* Surcos de escudos (capa de aristas, no suma al conteo de polígonos) */
/* ------------------------------------------------------------------ */

function pathFromPoints(points, close = false) {
  const path = points.map(([x, y]) => `${round(x)} ${round(y)}`).join(' L')
  return `M${path}${close ? ' Z' : ''}`
}

function interpolateY(points, x) {
  for (let index = 0; index < points.length - 1; index += 1) {
    const [x1, y1] = points[index]
    const [x2, y2] = points[index + 1]
    if (x >= x1 && x <= x2 && x2 !== x1) return y1 + ((y2 - y1) * (x - x1)) / (x2 - x1)
  }
  return points[points.length - 1][1]
}

const VERTEBRAL_BOUNDARIES = [168, 213, 259, 305, 351, 397]
const VERTEBRAL_HALF = [33, 42, 47, 45, 39, 30]
const VERTEBRAL_CENTERS = [190.5, 236, 282, 328, 374]
const VERTEBRAL_PEAK = [41, 48.5, 50, 46, 38.5]
const VERTEBRAL_TOP_SEAM = []
for (let index = 0; index < VERTEBRAL_BOUNDARIES.length; index += 1) {
  VERTEBRAL_TOP_SEAM.push([VERTEBRAL_BOUNDARIES[index], 240 - VERTEBRAL_HALF[index]])
  if (index < VERTEBRAL_CENTERS.length) {
    VERTEBRAL_TOP_SEAM.push([VERTEBRAL_CENTERS[index], 240 - VERTEBRAL_PEAK[index]])
  }
}
const VERTEBRAL_BOTTOM_SEAM = VERTEBRAL_TOP_SEAM.map(([x, y]) => [x, 480 - y])
const VERTEBRAL_EXTENDED = [...VERTEBRAL_TOP_SEAM, [440, 218]]

const INNER_SEAM_TOP = [
  [166, 240], [142, 218], [124, 196], [128, 172], [146, 150], [174, 132],
  [210, 120], [252, 114], [296, 112], [338, 118], [378, 132], [414, 158], [440, 240],
]
const INNER_SEAM = [...INNER_SEAM_TOP, ...INNER_SEAM_TOP.slice(1, -1).reverse().map(mirrorPoint)]
const COSTAL_BOUNDARIES = [168, 232, 296, 360, 420]

const seamPaths = [
  pathFromPoints(VERTEBRAL_TOP_SEAM),
  pathFromPoints(VERTEBRAL_BOTTOM_SEAM),
  ...VERTEBRAL_BOUNDARIES.map((x, index) =>
    pathFromPoints([
      [x, 240 - VERTEBRAL_HALF[index]],
      [x, 240 + VERTEBRAL_HALF[index]],
    ]),
  ),
  pathFromPoints(INNER_SEAM, true),
  pathFromPoints(SHELL_CONTOUR, true),
  ...COSTAL_BOUNDARIES.map((x) => {
    const yVertebral = interpolateY(VERTEBRAL_EXTENDED, x)
    const yInner = interpolateY(INNER_SEAM_TOP, x)
    return pathFromPoints([[x, yVertebral], [x, yInner]])
  }),
]
for (let index = 1; index < INNER_SEAM_TOP.length - 1; index += 2) {
  const point = INNER_SEAM_TOP[index]
  const nearest = SHELL_CONTOUR.reduce((best, candidate) =>
    distance(point, candidate) < distance(point, best) ? candidate : best,
  )
  seamPaths.push(pathFromPoints([point, nearest]))
  seamPaths.push(pathFromPoints([mirrorPoint(point), mirrorPoint(nearest)]))
}
const SHELL_SEAMS = seamPaths.join(' ')

const FRONT_SCALE_ROW = [
  [468, 148], [486, 116], [488, 82], [470, 48], [438, 28],
]
const flipperPaths = [
  pathFromPoints(FRONT_FLIPPER, true),
  pathFromPoints(FRONT_FLIPPER.map(mirrorPoint), true),
  pathFromPoints(HIND_FLIPPER, true),
  pathFromPoints(HIND_FLIPPER.map(mirrorPoint), true),
  pathFromPoints(FRONT_SCALE_ROW),
  pathFromPoints(FRONT_SCALE_ROW.map(mirrorPoint)),
]
for (const point of FRONT_SCALE_ROW) {
  const nearest = FRONT_LEADING_EDGE.reduce((best, candidate) =>
    distance(point, candidate) < distance(point, best) ? candidate : best,
  )
  flipperPaths.push(pathFromPoints([point, nearest]))
  flipperPaths.push(pathFromPoints([mirrorPoint(point), mirrorPoint(nearest)]))
}
flipperPaths.push(
  pathFromPoints(HIND_LEADING_EDGE),
  pathFromPoints(HIND_LEADING_EDGE.map(mirrorPoint)),
)
const FLIPPER_SEAMS = flipperPaths.join(' ')

const HEAD_SEAMS = [
  pathFromPoints(HEAD_CONTOUR, true),
  pathFromPoints([[456, 226], [462, 240], [456, 254]]),
  pathFromPoints([[454, 240], [548, 240]]),
  pathFromPoints([[492, 224], [514, 208], [538, 210]]),
  pathFromPoints([[492, 256], [514, 272], [538, 270]]),
  pathFromPoints([[548, 228], [562, 240], [548, 252]]),
  pathFromPoints([[518, 199], [532, 214], [518, 229], [504, 214]], true),
  pathFromPoints([[518, 251], [532, 266], [518, 281], [504, 266]], true),
].join(' ')

const budgets = {
  shell: [115, 135],
  frontFlippers: [55, 65],
  hindFlippers: [20, 24],
  head: [24, 30],
  tail: [4, 6],
}
for (const [part, [min, max]] of Object.entries(budgets)) {
  if (counts[part] < min || counts[part] > max) {
    console.error(`Presupuesto inválido para ${part}: ${counts[part]} (esperado ${min}-${max})`)
    process.exitCode = 1
  }
}
if (total < 220 || total > 260) {
  console.error(`Total fuera de presupuesto: ${total} (esperado 220-260)`)
  process.exitCode = 1
}

/* ------------------------------------------------------------------ */
/* Escritura estática                                                  */
/* ------------------------------------------------------------------ */

const serializeFacets = (faces) =>
  faces
    .map(({ points, fill }) => `    { points: '${points}', fill: '${fill}' },`)
    .join('\n')

const source = `/**
 * AUTO-GENERADO por scripts/generate-sea-turtle-mesh.mjs
 * No editar a mano: ejecuta el generador para cambiar la malla.
 *
 * Chelonia mydas · vista cenital · viewBox 0 0 640 480
 * Simetría sobre y = 240 · triángulos por región:
 * shell ${counts.shell} · frontFlippers ${counts.frontFlippers} · hindFlippers ${counts.hindFlippers}
 * head ${counts.head} · tail ${counts.tail} · total ${total}
 */

export interface SeaTurtleFacet {
  points: string
  fill: string
}

export interface SeaTurtleMesh {
  hindFlippers: SeaTurtleFacet[]
  frontFlippers: SeaTurtleFacet[]
  tail: SeaTurtleFacet[]
  shell: SeaTurtleFacet[]
  head: SeaTurtleFacet[]
}

export const SEA_TURTLE_MESH = {
  hindFlippers: [
${serializeFacets(mesh.hindFlippers)}
  ],
  frontFlippers: [
${serializeFacets(mesh.frontFlippers)}
  ],
  tail: [
${serializeFacets(mesh.tail)}
  ],
  shell: [
${serializeFacets(mesh.shell)}
  ],
  head: [
${serializeFacets(mesh.head)}
  ],
} satisfies SeaTurtleMesh

export const SEA_TURTLE_POLYGON_COUNT =
  SEA_TURTLE_MESH.hindFlippers.length +
  SEA_TURTLE_MESH.frontFlippers.length +
  SEA_TURTLE_MESH.tail.length +
  SEA_TURTLE_MESH.shell.length +
  SEA_TURTLE_MESH.head.length

/** Surcos de los 5 escudos vertebrales, 4 pares costales y anillo marginal. */
export const SEA_TURTLE_SHELL_SEAMS = '${SHELL_SEAMS}'

/** Cresta del borde de ataque de las aletas frontales y traseras. */
export const SEA_TURTLE_FLIPPER_SEAMS = '${FLIPPER_SEAMS}'

/** Cuencas oculares, cejas y línea del pico. */
export const SEA_TURTLE_HEAD_SEAMS = '${HEAD_SEAMS}'
`

await writeFile(OUTPUT, source, 'utf8')
console.log(`seaTurtleMesh.ts generado · ${total} triángulos`, counts)
if (process.exitCode) process.exit(process.exitCode)
