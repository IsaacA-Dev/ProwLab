import { spring } from 'animejs'
import type { JSAnimation } from 'animejs'
import { useEffect, useRef } from 'react'
import { prefersReducedMotion, staggerPolygons } from '../../../animations'
import { ANIMAL_COLORS } from '../palette'
import type { AnimalSvgProps } from '../types'
import { ANIMAL_VIEWBOX } from '../types'

interface Facet {
  points: string
  fill: string
  fillOpacity?: number
}

export interface SeaTurtleLowPolyProps extends AnimalSvgProps {
  /** Cambia el número para volver a ensamblar la tortuga. */
  assemblyKey?: number
}

const HIND_FLIPPERS: Facet[] = [
  // Aleta trasera superior (iluminada)
  { points: '181,214 196,188 146,194', fill: ANIMAL_COLORS.mintShadow },
  { points: '196,188 164,158 146,194', fill: ANIMAL_COLORS.mintDeep },
  { points: '146,194 164,158 126,148', fill: ANIMAL_COLORS.mint },
  { points: '146,194 126,148 112,174', fill: ANIMAL_COLORS.petrol },
  // Aleta trasera inferior (sombra)
  { points: '181,266 196,292 146,286', fill: ANIMAL_COLORS.petrolDeep },
  { points: '196,292 164,322 146,286', fill: ANIMAL_COLORS.petrol },
  { points: '146,286 164,322 126,332', fill: ANIMAL_COLORS.mintShadow },
  { points: '146,286 126,332 112,306', fill: ANIMAL_COLORS.petrolDeep },
]

const FRONT_FLIPPERS: Facet[] = [
  // Aleta frontal superior (iluminada, barrido hidrodinámico)
  { points: '424,204 452,162 420,148', fill: ANIMAL_COLORS.mint },
  { points: '424,204 420,148 396,162', fill: ANIMAL_COLORS.mintDeep },
  { points: '396,162 420,148 396,126', fill: ANIMAL_COLORS.petrol },
  { points: '420,148 452,162 446,114', fill: ANIMAL_COLORS.mintDeep },
  { points: '420,148 446,114 412,104', fill: ANIMAL_COLORS.mint },
  { points: '396,126 420,148 412,104', fill: ANIMAL_COLORS.mintShadow },
  { points: '396,126 412,104 380,92', fill: ANIMAL_COLORS.petrol },
  { points: '412,104 446,114 412,74', fill: ANIMAL_COLORS.ultraviolet },
  { points: '380,92 412,104 412,74', fill: ANIMAL_COLORS.mintDeep },
  { points: '380,92 412,74 360,56', fill: ANIMAL_COLORS.mint },
  // Aleta frontal inferior (sombra)
  { points: '424,276 452,318 420,332', fill: ANIMAL_COLORS.mintDeep },
  { points: '424,276 420,332 396,318', fill: ANIMAL_COLORS.petrolDeep },
  { points: '396,318 420,332 396,354', fill: ANIMAL_COLORS.petrol },
  { points: '420,332 452,318 446,366', fill: ANIMAL_COLORS.mintShadow },
  { points: '420,332 446,366 412,376', fill: ANIMAL_COLORS.petrol },
  { points: '396,354 420,332 412,376', fill: ANIMAL_COLORS.petrolDeep },
  { points: '396,354 412,376 380,388', fill: ANIMAL_COLORS.mintShadow },
  { points: '412,376 446,366 412,406', fill: ANIMAL_COLORS.ultravioletDeep },
  { points: '380,388 412,376 412,406', fill: ANIMAL_COLORS.petrol },
  { points: '380,388 412,406 360,424', fill: ANIMAL_COLORS.mintDeep },
]

const TAIL: Facet[] = [
  { points: '172,230 166,240 134,240', fill: ANIMAL_COLORS.mintShadow },
  { points: '166,240 172,250 134,240', fill: ANIMAL_COLORS.petrolDeep },
]

const SHELL_FACETS: Facet[] = [
  // Caparazón — banda interior superior (cresta dorsal iluminada)
  { points: '166,240 220,206 226,240', fill: ANIMAL_COLORS.mintShadow },
  { points: '226,240 220,206 282,188', fill: ANIMAL_COLORS.mintDeep },
  { points: '226,240 282,188 288,240', fill: ANIMAL_COLORS.mint },
  { points: '288,240 282,188 348,186', fill: ANIMAL_COLORS.mintDeep },
  { points: '288,240 348,186 352,240', fill: ANIMAL_COLORS.mint },
  { points: '352,240 348,186 396,206', fill: ANIMAL_COLORS.ultraviolet },
  { points: '352,240 396,206 418,240', fill: ANIMAL_COLORS.mintDeep },
  // Caparazón — banda exterior superior (borde marginal iluminado)
  { points: '166,240 196,188 220,206', fill: ANIMAL_COLORS.petrol },
  { points: '220,206 196,188 258,152', fill: ANIMAL_COLORS.mintDeep },
  { points: '220,206 258,152 282,188', fill: ANIMAL_COLORS.mintShadow },
  { points: '282,188 258,152 334,140', fill: ANIMAL_COLORS.mint },
  { points: '282,188 334,140 348,186', fill: ANIMAL_COLORS.mintShadow },
  { points: '348,186 334,140 396,162', fill: ANIMAL_COLORS.mint },
  { points: '348,186 396,162 396,206', fill: ANIMAL_COLORS.mintDeep },
  { points: '396,206 396,162 424,204', fill: ANIMAL_COLORS.ultravioletDeep },
  { points: '396,206 424,204 418,240', fill: ANIMAL_COLORS.petrol },
  // Caparazón — banda interior inferior (cresta dorsal en sombra)
  { points: '166,240 226,240 220,274', fill: ANIMAL_COLORS.petrol },
  { points: '226,240 282,292 220,274', fill: ANIMAL_COLORS.mintShadow },
  { points: '226,240 288,240 282,292', fill: ANIMAL_COLORS.petrol },
  { points: '288,240 348,294 282,292', fill: ANIMAL_COLORS.mintDeep },
  { points: '288,240 352,240 348,294', fill: ANIMAL_COLORS.mintShadow },
  { points: '352,240 396,274 348,294', fill: ANIMAL_COLORS.ultravioletDeep },
  { points: '352,240 418,240 396,274', fill: ANIMAL_COLORS.petrol },
  // Caparazón — banda exterior inferior (borde marginal en sombra)
  { points: '166,240 220,274 196,292', fill: ANIMAL_COLORS.petrolDeep },
  { points: '220,274 258,328 196,292', fill: ANIMAL_COLORS.petrol },
  { points: '220,274 282,292 258,328', fill: ANIMAL_COLORS.petrolDeep },
  { points: '282,292 334,340 258,328', fill: ANIMAL_COLORS.mintShadow },
  { points: '282,292 348,294 334,340', fill: ANIMAL_COLORS.petrol },
  { points: '348,294 396,318 334,340', fill: ANIMAL_COLORS.petrolDeep },
  { points: '348,294 396,274 396,318', fill: ANIMAL_COLORS.mintShadow },
  { points: '396,274 424,276 396,318', fill: ANIMAL_COLORS.petrol },
  { points: '396,274 418,240 424,276', fill: ANIMAL_COLORS.petrolDeep },
]

const HEAD: Facet[] = [
  // Cuello y cráneo superior (iluminado)
  { points: '418,240 421,222 452,240', fill: ANIMAL_COLORS.petrol },
  { points: '421,222 450,218 452,240', fill: ANIMAL_COLORS.mintShadow },
  { points: '452,240 450,218 480,209', fill: ANIMAL_COLORS.mintDeep },
  { points: '452,240 480,209 488,240', fill: ANIMAL_COLORS.mint },
  { points: '488,240 480,209 512,220', fill: ANIMAL_COLORS.mintDeep },
  { points: '488,240 512,220 536,240', fill: ANIMAL_COLORS.mint },
  // Cuello y cráneo inferior (sombra)
  { points: '418,240 452,240 421,258', fill: ANIMAL_COLORS.petrolDeep },
  { points: '421,258 452,240 450,262', fill: ANIMAL_COLORS.petrol },
  { points: '452,240 480,271 450,262', fill: ANIMAL_COLORS.petrolDeep },
  { points: '452,240 488,240 480,271', fill: ANIMAL_COLORS.mintShadow },
  { points: '488,240 512,260 480,271', fill: ANIMAL_COLORS.petrol },
  { points: '488,240 536,240 512,260', fill: ANIMAL_COLORS.mintDeep },
  // Ojos geométricos
  { points: '490,218 505,221 497,227', fill: ANIMAL_COLORS.obsidian },
  { points: '497,220 503,222 498,224', fill: ANIMAL_COLORS.white },
  { points: '490,262 505,259 497,253', fill: ANIMAL_COLORS.obsidian },
  { points: '497,260 503,258 498,256', fill: ANIMAL_COLORS.white },
]

function Facets({ facets }: { facets: Facet[] }) {
  return (
    <>
      {facets.map((facet, index) => (
        <polygon
          key={index}
          points={facet.points}
          fill={facet.fill}
          fillOpacity={facet.fillOpacity}
          stroke={facet.fill}
          strokeWidth="0.75"
          strokeLinejoin="round"
          opacity={0}
          data-assemble="true"
        />
      ))}
    </>
  )
}

/**
 * Tortuga marina Low-Poly.
 *
 * Cada faceta es un `<polygon>` independiente. El ensamblado usa el helper de
 * stagger con un easing Spring real de anime.js 5.
 */
export function SeaTurtleLowPoly({
  title,
  className,
  assemblyKey = 0,
  ...props
}: SeaTurtleLowPolyProps) {
  const svgRef = useRef<SVGSVGElement>(null)
  const animationRef = useRef<JSAnimation | null>(null)

  useEffect(() => {
    const polygons = svgRef.current?.querySelectorAll<SVGPolygonElement>('[data-assemble]')
    if (!polygons || polygons.length === 0) return

    animationRef.current?.cancel()

    if (prefersReducedMotion()) {
      for (const polygon of polygons) {
        polygon.style.opacity = '1'
        polygon.style.transform = 'none'
      }
      return
    }

    animationRef.current = staggerPolygons(polygons, {
      duration: 1600,
      stagger: 12,
      from: 'center',
      scaleFrom: 0.42,
      ease: spring({ stiffness: 115, damping: 14, mass: 1 }),
    })

    return () => {
      animationRef.current?.cancel()
    }
  }, [assemblyKey])

  return (
    <svg
      ref={svgRef}
      viewBox={ANIMAL_VIEWBOX}
      preserveAspectRatio="xMidYMid meet"
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      className={className}
      data-animal="sea-turtle"
      data-technique="low-poly"
      {...props}
    >
      {title ? <title>{title}</title> : null}

      <g data-part="hind-flippers">
        <Facets facets={HIND_FLIPPERS} />
      </g>
      <g data-part="front-flippers">
        <Facets facets={FRONT_FLIPPERS} />
      </g>
      <g data-part="tail">
        <Facets facets={TAIL} />
      </g>
      <g data-part="shell">
        <Facets facets={SHELL_FACETS} />
      </g>
      <g data-part="head">
        <Facets facets={HEAD} />
      </g>
    </svg>
  )
}
