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
  {
    points: '250,168 214,128 180,110 192,148 232,192',
    fill: ANIMAL_COLORS.mintShadow,
  },
  {
    points: '214,128 180,110 198,154 192,148',
    fill: ANIMAL_COLORS.petrol,
  },
  {
    points: '250,168 232,192 218,160 236,145',
    fill: ANIMAL_COLORS.petrolDeep,
  },
  {
    points: '256,326 224,368 186,396 198,360 234,308',
    fill: ANIMAL_COLORS.mintShadow,
  },
  {
    points: '224,368 186,396 176,390 200,354',
    fill: ANIMAL_COLORS.petrol,
  },
  {
    points: '256,326 238,302 222,342 234,308',
    fill: ANIMAL_COLORS.petrolDeep,
  },
]

const FRONT_FLIPPERS: Facet[] = [
  {
    points: '438,190 498,146 558,102 586,96 548,154 492,204 452,210',
    fill: ANIMAL_COLORS.petrolDeep,
  },
  {
    points: '438,190 498,146 492,204 452,210',
    fill: ANIMAL_COLORS.mintDeep,
  },
  {
    points: '498,146 558,102 562,148 492,204',
    fill: ANIMAL_COLORS.petrol,
  },
  {
    points: '558,102 586,96 548,154 562,148',
    fill: ANIMAL_COLORS.mint,
  },
  {
    points: '586,96 570,140 548,154',
    fill: ANIMAL_COLORS.ultraviolet,
    fillOpacity: 0.58,
  },
  {
    points: '444,294 502,334 564,388 588,392 550,340 494,296 458,278',
    fill: ANIMAL_COLORS.petrolDeep,
  },
  {
    points: '444,294 494,296 502,334',
    fill: ANIMAL_COLORS.mintDeep,
  },
  {
    points: '502,334 564,388 588,392 550,340',
    fill: ANIMAL_COLORS.petrol,
  },
  {
    points: '564,388 588,392 570,366',
    fill: ANIMAL_COLORS.mint,
  },
  {
    points: '444,294 458,278 494,296',
    fill: ANIMAL_COLORS.ultraviolet,
    fillOpacity: 0.5,
  },
]

const TAIL: Facet[] = [
  { points: '218,242 186,238 204,258', fill: ANIMAL_COLORS.petrolDeep },
  { points: '218,242 204,258 228,258', fill: ANIMAL_COLORS.mintShadow },
]

const SHELL_RIM: Facet[] = [
  {
    points:
      '204,242 226,186 270,148 324,130 380,140 426,174 452,222 454,272 428,316 384,348 330,358 276,346 232,312',
    fill: ANIMAL_COLORS.petrol,
  },
  {
    points: '230,264 250,300 232,312 222,280',
    fill: ANIMAL_COLORS.mintShadow,
  },
  {
    points: '438,272 454,272 428,316 414,310',
    fill: ANIMAL_COLORS.mintShadow,
  },
  {
    points: '426,174 452,222 436,228 402,190',
    fill: ANIMAL_COLORS.petrol,
  },
]

const SHELL_FACETS: Facet[] = [
  {
    points: '228,242 246,194 284,162 326,148 372,158 412,186 436,228 438,272 414,310 372,336 330,344 288,332 250,300 230,264',
    fill: ANIMAL_COLORS.petrolDeep,
  },
  {
    points: '252,196 306,158 305,204 264,222',
    fill: ANIMAL_COLORS.petrol,
  },
  {
    points: '306,158 348,166 340,210 305,204',
    fill: ANIMAL_COLORS.mintDeep,
  },
  {
    points: '348,166 402,190 390,226 340,210',
    fill: ANIMAL_COLORS.mint,
  },
  {
    points: '318,140 350,148 344,176 320,170',
    fill: ANIMAL_COLORS.ultraviolet,
    fillOpacity: 0.62,
  },
  {
    points: '264,222 305,204 312,254 262,256',
    fill: ANIMAL_COLORS.mint,
  },
  {
    points: '305,204 340,210 348,258 312,254',
    fill: ANIMAL_COLORS.mintShadow,
  },
  {
    points: '340,210 390,226 388,268 348,258',
    fill: ANIMAL_COLORS.petrol,
  },
  {
    points: '312,254 348,258 340,280 314,272',
    fill: ANIMAL_COLORS.ultraviolet,
    fillOpacity: 0.36,
  },
  {
    points: '262,256 312,254 314,300 270,292',
    fill: ANIMAL_COLORS.petrol,
  },
  {
    points: '312,254 348,258 344,306 314,300',
    fill: ANIMAL_COLORS.mintDeep,
  },
  {
    points: '348,258 388,268 380,308 344,306',
    fill: ANIMAL_COLORS.mintShadow,
  },
  {
    points: '270,292 314,300 330,336 288,330',
    fill: ANIMAL_COLORS.mintDeep,
  },
  {
    points: '344,306 380,308 372,334 330,336',
    fill: ANIMAL_COLORS.petrol,
  },
  {
    points: '226,186 270,148 252,196 230,240',
    fill: ANIMAL_COLORS.mintShadow,
  },
]

const HEAD: Facet[] = [
  {
    points: '446,222 476,212 492,224 486,256 454,258',
    fill: ANIMAL_COLORS.petrolDeep,
  },
  {
    points: '484,214 520,204 556,220 570,244 544,266 502,260 486,248',
    fill: ANIMAL_COLORS.mintDeep,
  },
  {
    points: '484,214 520,204 544,226 504,232',
    fill: ANIMAL_COLORS.mint,
  },
  {
    points: '486,248 504,232 544,226 544,266 502,260',
    fill: ANIMAL_COLORS.petrol,
  },
  {
    points: '544,226 570,244 544,266 536,248',
    fill: ANIMAL_COLORS.ultraviolet,
    fillOpacity: 0.52,
  },
  {
    points: '514,228 526,226 530,238 520,244 511,237',
    fill: ANIMAL_COLORS.petrolDeep,
  },
  { points: '522,231 527,233 522,236', fill: ANIMAL_COLORS.white },
  {
    points: '502,208 520,204 518,218 504,220',
    fill: ANIMAL_COLORS.ultraviolet,
    fillOpacity: 0.42,
  },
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
      stagger: 20,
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
        <Facets facets={SHELL_RIM} />
        <Facets facets={SHELL_FACETS} />
      </g>
      <g data-part="head">
        <Facets facets={HEAD} />
      </g>
    </svg>
  )
}
