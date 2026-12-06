import { animate, spring } from 'animejs'
import type { JSAnimation } from 'animejs'
import { useEffect, useRef } from 'react'
import { prefersReducedMotion, staggerPolygons } from '../../../animations'
import type { AnimalSvgProps } from '../types'
import { ANIMAL_VIEWBOX } from '../types'
import {
  SEA_TURTLE_FLIPPER_SEAMS,
  SEA_TURTLE_HEAD_SEAMS,
  SEA_TURTLE_MESH,
  SEA_TURTLE_SHELL_SEAMS,
} from './seaTurtleMesh'
import type { SeaTurtleFacet } from './seaTurtleMesh'

export interface SeaTurtleLowPolyProps extends AnimalSvgProps {
  /** Cambia el número para volver a ensamblar la tortuga. */
  assemblyKey?: number
}

function Facets({ facets }: { facets: SeaTurtleFacet[] }) {
  return (
    <>
      {facets.map((facet, index) => (
        <polygon
          key={index}
          points={facet.points}
          fill={facet.fill}
          stroke={facet.fill}
          strokeWidth="0.65"
          strokeLinejoin="round"
          opacity={0}
          data-assemble="true"
        />
      ))}
    </>
  )
}

/**
 * Tortuga marina Low-Poly de alta densidad.
 *
 * La malla está precalculada en `seaTurtleMesh.ts` por el generador
 * determinista de `scripts/generate-sea-turtle-mesh.mjs`. Cada faceta es un
 * `<polygon>` independiente y el ensamblado usa el stagger con spring real
 * de anime.js 5.
 */
export function SeaTurtleLowPoly({
  title,
  className,
  assemblyKey = 0,
  ...props
}: SeaTurtleLowPolyProps) {
  const svgRef = useRef<SVGSVGElement>(null)
  const animationRef = useRef<JSAnimation | null>(null)
  const detailAnimationRef = useRef<JSAnimation | null>(null)

  useEffect(() => {
    const svg = svgRef.current
    const polygons = svg?.querySelectorAll<SVGPolygonElement>('[data-assemble]')
    if (!svg || !polygons || polygons.length === 0) return
    const details = svg.querySelectorAll<SVGPathElement>('[data-detail]')

    animationRef.current?.cancel()
    detailAnimationRef.current?.cancel()

    if (prefersReducedMotion()) {
      for (const polygon of polygons) {
        polygon.style.opacity = '1'
        polygon.style.transform = 'none'
      }
      for (const detail of details) detail.style.opacity = '0.65'
      return
    }

    for (const detail of details) detail.style.opacity = '0'

    animationRef.current = staggerPolygons(polygons, {
      duration: 1050,
      stagger: 5,
      from: 'center',
      scaleFrom: 0.45,
      ease: spring({ stiffness: 115, damping: 14, mass: 1 }),
    })
    detailAnimationRef.current = animate(details, {
      opacity: [0, 0.65],
      duration: 700,
      delay: 1050,
      ease: 'outQuad',
    })

    return () => {
      animationRef.current?.cancel()
      detailAnimationRef.current?.cancel()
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
        <Facets facets={SEA_TURTLE_MESH.hindFlippers} />
      </g>
      <g data-part="front-flippers">
        <Facets facets={SEA_TURTLE_MESH.frontFlippers} />
        <path
          d={SEA_TURTLE_FLIPPER_SEAMS}
          fill="none"
          stroke="#041B14"
          strokeWidth="0.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={0}
          data-detail="true"
          pointerEvents="none"
        />
      </g>
      <g data-part="tail">
        <Facets facets={SEA_TURTLE_MESH.tail} />
      </g>
      <g data-part="shell">
        <Facets facets={SEA_TURTLE_MESH.shell} />
        <path
          d={SEA_TURTLE_SHELL_SEAMS}
          fill="none"
          stroke="#041B14"
          strokeWidth="1.05"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={0}
          data-detail="true"
          pointerEvents="none"
        />
      </g>
      <g data-part="head">
        <Facets facets={SEA_TURTLE_MESH.head} />
        <path
          d={SEA_TURTLE_HEAD_SEAMS}
          fill="none"
          stroke="#041B14"
          strokeWidth="0.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={0}
          data-detail="true"
          pointerEvents="none"
        />
      </g>
    </svg>
  )
}
