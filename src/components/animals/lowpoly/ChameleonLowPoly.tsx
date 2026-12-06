import { stagger } from 'animejs'
import { useEffect, useRef } from 'react'
import { createMotionTimeline, prefersReducedMotion } from '../../../animations'
import { ANIMAL_COLORS } from '../palette'
import type { AnimalSvgProps } from '../types'
import { ANIMAL_VIEWBOX } from '../types'

interface Facet {
  points: string
  fill: string
}

export interface ChameleonLowPolyProps extends AnimalSvgProps {
  /** Cambia el número para lanzar una nueva ola de camuflaje. */
  camouflageKey?: number
}

const BRANCH: Facet[] = [
  { points: '100,392 470,344 562,352 190,414', fill: ANIMAL_COLORS.petrolDeep },
  { points: '100,392 470,344 476,352 120,402', fill: ANIMAL_COLORS.petrol },
  { points: '492,348 522,318 548,338 524,358', fill: ANIMAL_COLORS.mintShadow },
  { points: '522,318 548,338 536,344 514,330', fill: ANIMAL_COLORS.petrol },
]

const TAIL: Facet[] = [
  { points: '282,290 302,314 252,326 236,306', fill: ANIMAL_COLORS.petrol },
  { points: '236,306 252,326 202,332 192,308', fill: ANIMAL_COLORS.mintDeep },
  { points: '192,308 202,332 162,314 156,290', fill: ANIMAL_COLORS.petrol },
  { points: '156,290 162,314 142,290 150,264', fill: ANIMAL_COLORS.mintShadow },
  { points: '150,264 142,290 144,258 164,238', fill: ANIMAL_COLORS.petrol },
  { points: '164,238 144,258 162,228 190,222', fill: ANIMAL_COLORS.mintDeep },
  { points: '190,222 162,228 188,208 216,216', fill: ANIMAL_COLORS.petrol },
  { points: '216,216 188,208 218,204 240,224', fill: ANIMAL_COLORS.mintShadow },
  { points: '240,224 218,204 246,218 250,240', fill: ANIMAL_COLORS.petrol },
  { points: '250,240 246,218 262,238 254,258', fill: ANIMAL_COLORS.mintDeep },
  { points: '188,208 216,216 200,202', fill: ANIMAL_COLORS.ultraviolet },
]

const LEGS: Facet[] = [
  { points: '412,272 438,274 450,310 432,324', fill: ANIMAL_COLORS.mintDeep },
  { points: '432,324 450,310 472,342 460,356', fill: ANIMAL_COLORS.petrol },
  { points: '460,350 484,348 500,360 480,368 458,362', fill: ANIMAL_COLORS.mint },
  { points: '480,368 492,378 482,364', fill: ANIMAL_COLORS.mintShadow },
  { points: '468,368 472,382 458,366', fill: ANIMAL_COLORS.mintShadow },
  { points: '296,306 320,304 334,340 316,352', fill: ANIMAL_COLORS.petrol },
  { points: '316,352 334,340 356,360 342,370', fill: ANIMAL_COLORS.mintDeep },
  { points: '326,362 350,358 366,370 344,378 322,372', fill: ANIMAL_COLORS.mint },
  { points: '344,378 354,390 340,374', fill: ANIMAL_COLORS.mintShadow },
  { points: '330,376 332,390 322,374', fill: ANIMAL_COLORS.mintShadow },
]

const BODY: Facet[] = [
  {
    points:
      '262,296 274,238 306,202 348,184 388,192 418,216 438,252 442,286 420,318 382,334 338,330 298,318',
    fill: ANIMAL_COLORS.petrolDeep,
  },
  { points: '274,238 306,202 348,184 365,220 320,245', fill: ANIMAL_COLORS.mint },
  { points: '348,184 388,192 418,216 386,242 365,220', fill: ANIMAL_COLORS.mintDeep },
  { points: '320,245 365,220 386,242 394,280 340,282', fill: ANIMAL_COLORS.petrol },
  { points: '274,238 320,245 340,282 322,305 286,295', fill: ANIMAL_COLORS.mintDeep },
  {
    points: '340,282 394,280 420,318 382,334 338,330 322,305',
    fill: ANIMAL_COLORS.mintShadow,
  },
  { points: '306,202 330,210 318,230 300,216', fill: ANIMAL_COLORS.ultraviolet },
  { points: '368,212 388,224 374,238', fill: ANIMAL_COLORS.ultraviolet },
  { points: '300,212 306,188 316,208', fill: ANIMAL_COLORS.mintShadow },
  { points: '330,202 338,176 348,198', fill: ANIMAL_COLORS.petrol },
  { points: '360,196 374,172 382,194', fill: ANIMAL_COLORS.mintShadow },
  { points: '394,200 412,182 414,204', fill: ANIMAL_COLORS.petrol },
]

const HEAD: Facet[] = [
  {
    points: '420,230 446,206 474,196 502,204 524,222 530,242 514,262 484,272 452,264 434,250',
    fill: ANIMAL_COLORS.mintDeep,
  },
  { points: '464,200 488,164 512,192 506,208 480,210', fill: ANIMAL_COLORS.mint },
  { points: '488,164 512,192 500,198 480,176', fill: ANIMAL_COLORS.ultraviolet },
  { points: '434,236 464,216 496,216 512,232 480,244 450,248', fill: ANIMAL_COLORS.mint },
  {
    points: '450,248 480,244 514,262 484,272 452,264 434,250',
    fill: ANIMAL_COLORS.petrol,
  },
  { points: '514,262 530,242 540,248 522,264', fill: ANIMAL_COLORS.ultraviolet },
  { points: '530,242 540,248 534,232', fill: ANIMAL_COLORS.mintShadow },
]

const EYE: Facet[] = [
  {
    points: '486,234 492,220 506,214 520,220 526,234 520,248 506,254 492,248',
    fill: ANIMAL_COLORS.petrolDeep,
  },
  {
    points: '496,232 504,224 516,228 520,238 514,248 502,250 494,242',
    fill: ANIMAL_COLORS.ultraviolet,
  },
  {
    points: '502,234 510,230 514,236 510,244 504,244 500,239',
    fill: ANIMAL_COLORS.obsidian,
  },
  { points: '510,232 514,234 510,238', fill: ANIMAL_COLORS.white },
]

function Facets({ facets, camo = false }: { facets: Facet[]; camo?: boolean }) {
  return (
    <>
      {facets.map((facet, index) => (
        <polygon
          key={index}
          points={facet.points}
          fill={facet.fill}
          {...(camo ? { 'data-camo': 'true' } : {})}
        />
      ))}
    </>
  )
}

const CAMO_FAMILY: Record<string, 'mint' | 'petrol' | 'ultraviolet'> = {
  [ANIMAL_COLORS.mint]: 'mint',
  [ANIMAL_COLORS.mintDeep]: 'mint',
  [ANIMAL_COLORS.mintShadow]: 'mint',
  [ANIMAL_COLORS.petrol]: 'petrol',
  [ANIMAL_COLORS.petrolDeep]: 'petrol',
  [ANIMAL_COLORS.ultraviolet]: 'ultraviolet',
  [ANIMAL_COLORS.ultravioletDeep]: 'ultraviolet',
}

function camouflageTarget(baseFill: string): string {
  const family = CAMO_FAMILY[baseFill] ?? 'mint'
  if (family === 'mint') return ANIMAL_COLORS.ultraviolet
  if (family === 'petrol') return ANIMAL_COLORS.mint
  return ANIMAL_COLORS.petrol
}

/**
 * Camaleón Low-Poly con camuflaje cromático.
 *
 * La ola recorre las facetas de cabeza a cola, cambia los tres tonos de la
 * marca y regresa a la geometría original con un stagger inverso.
 */
export function ChameleonLowPoly({
  title,
  className,
  camouflageKey = 0,
  ...props
}: ChameleonLowPolyProps) {
  const svgRef = useRef<SVGSVGElement>(null)
  const animationRef = useRef<ReturnType<typeof createMotionTimeline> | null>(null)

  useEffect(() => {
    const polygons = svgRef.current?.querySelectorAll<SVGPolygonElement>('[data-camo]')
    if (!polygons || polygons.length === 0) return

    animationRef.current?.cancel()

    if (prefersReducedMotion()) return

    const bases = Array.from(polygons, (polygon) => polygon.getAttribute('fill') ?? ANIMAL_COLORS.mint)
    const targets = bases.map(camouflageTarget)

    const timeline = createMotionTimeline()
    timeline.add(polygons, {
      fill: (_target: unknown, index = 0) => targets[index] ?? ANIMAL_COLORS.ultraviolet,
      duration: 420,
      delay: stagger(15, { from: 'first' }),
      ease: 'inOutQuad',
    })
    timeline.add(
      polygons,
      {
        fill: (_target: unknown, index = 0) => bases[index] ?? ANIMAL_COLORS.mint,
        duration: 560,
        delay: stagger(10, { from: 'last' }),
        ease: 'outCubic',
      },
      '+=120',
    )

    animationRef.current = timeline

    return () => {
      timeline.cancel()
    }
  }, [camouflageKey])

  return (
    <svg
      ref={svgRef}
      viewBox={ANIMAL_VIEWBOX}
      preserveAspectRatio="xMidYMid meet"
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      className={className}
      data-animal="chameleon"
      data-technique="low-poly"
      {...props}
    >
      {title ? <title>{title}</title> : null}

      <g data-part="branch" data-static="true" opacity="0.62">
        <Facets facets={BRANCH} />
      </g>
      <g data-part="tail">
        <Facets facets={TAIL} camo />
      </g>
      <g data-part="legs">
        <Facets facets={LEGS} camo />
      </g>
      <g data-part="body">
        <Facets facets={BODY} camo />
      </g>
      <g data-part="head">
        <Facets facets={HEAD} camo />
      </g>
      <g data-part="eye" data-static="true">
        <Facets facets={EYE} />
      </g>
    </svg>
  )
}
