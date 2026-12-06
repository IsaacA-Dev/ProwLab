import { svg as animeSvg } from 'animejs'
import type { JSAnimation } from 'animejs'
import { useEffect, useRef } from 'react'
import { createMotionTimeline, drawLineArt, prefersReducedMotion } from '../../../animations'
import { ANIMAL_COLORS } from '../palette'
import type { AnimalSvgProps } from '../types'
import { ANIMAL_VIEWBOX } from '../types'

const HEAD_PATH =
  'M398 132 C438 116 482 132 490 162 C496 186 474 206 446 210 C418 214 392 198 390 170 C388 154 392 142 398 132 Z'
const BODY_PATH =
  'M398 204 C420 224 406 258 380 278 C350 302 312 320 278 310 C246 300 238 268 258 242 C280 214 320 206 350 192 C370 182 384 190 398 204 Z'
const TAIL_PATH =
  'M270 302 C232 324 190 326 166 304 C140 280 150 244 178 236 C202 229 218 250 210 268 C204 282 188 286 180 278'
const ROUTE_PATH =
  'M180 278 C225 300 258 292 290 268 C330 238 358 246 388 218 C400 207 410 198 424 190'

const LEG_PATHS = [
  'M400 218 C420 235 436 258 444 288 M444 288 C430 302 424 312 418 322 M444 288 C444 306 446 320 450 332 M444 288 C456 302 466 312 478 318',
  'M350 235 C330 254 320 276 314 300 M314 300 C300 312 292 322 286 334 M314 300 C312 316 312 328 314 340 M314 300 C324 314 332 322 344 328',
  'M330 295 C348 316 360 336 366 356 M366 356 C350 366 342 376 338 386 M366 356 C366 370 368 382 372 392 M366 356 C378 368 388 376 400 382',
  'M285 300 C268 320 258 340 254 358 M254 358 C238 368 230 378 226 388 M254 358 C254 372 256 384 260 394 M254 358 C268 368 278 376 290 382',
]

const TEXTURE_PATHS = [
  'M318 252 C338 238 358 238 376 250',
  'M300 276 C316 264 338 266 354 278',
  'M342 220 C354 210 370 208 382 214',
]

export interface GeckoLineArtProps extends AnimalSvgProps {
  /** Cambia el número para volver a dibujar el gecko. */
  drawKey?: number
  /** Cambia el número para lanzar un pulso de luz por la ruta. */
  pulseKey?: number
}

/**
 * Gecko Line-Art con ruta de pulso.
 *
 * El cuerpo se dibuja con drawLineArt; un segundo trigger recorre la ruta
 * interior con svg.createMotionPath() y un punto luminoso.
 */
export function GeckoLineArt({
  title,
  className,
  drawKey = 0,
  pulseKey = 0,
  ...props
}: GeckoLineArtProps) {
  const svgRef = useRef<SVGSVGElement>(null)
  const routeRef = useRef<SVGPathElement>(null)
  const pulseRef = useRef<SVGGElement>(null)
  const drawAnimationRef = useRef<JSAnimation | null>(null)
  const pulseAnimationRef = useRef<ReturnType<typeof createMotionTimeline> | null>(null)

  useEffect(() => {
    const svgElement = svgRef.current
    if (!svgElement) return

    drawAnimationRef.current?.cancel()
    const targets = svgElement.querySelectorAll<SVGGeometryElement>('[data-draw]')
    if (targets.length === 0) return

    if (prefersReducedMotion()) {
      for (const target of targets) {
        target.style.strokeDasharray = 'none'
        target.style.strokeDashoffset = '0'
      }
      return
    }

    drawAnimationRef.current = drawLineArt(targets, {
      duration: 2500,
      stagger: 32,
      ease: 'inOutSine',
    })

    return () => {
      drawAnimationRef.current?.cancel()
    }
  }, [drawKey])

  useEffect(() => {
    if (pulseKey <= 0 || prefersReducedMotion()) return

    const route = routeRef.current
    const pulse = pulseRef.current
    if (!route || !pulse) return

    pulseAnimationRef.current?.cancel()
    const motion = animeSvg.createMotionPath(route)
    pulse.style.transform = 'translate(0px, 0px)'
    pulse.style.opacity = '0'

    const timeline = createMotionTimeline()
    timeline.set(pulse, { opacity: 1 })
    timeline.add(pulse, {
      translateX: motion.translateX,
      translateY: motion.translateY,
      duration: 1700,
      ease: 'inOutSine',
    })
    timeline.add(pulse, { opacity: 0, duration: 260 }, 1480)

    pulseAnimationRef.current = timeline

    return () => {
      timeline.cancel()
    }
  }, [pulseKey])

  useEffect(() => {
    return () => {
      drawAnimationRef.current?.cancel()
      pulseAnimationRef.current?.cancel()
    }
  }, [])

  return (
    <svg
      ref={svgRef}
      viewBox={ANIMAL_VIEWBOX}
      preserveAspectRatio="xMidYMid meet"
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      className={className}
      data-animal="gecko"
      data-technique="line-art"
      data-lineart="true"
      {...props}
    >
      {title ? <title>{title}</title> : null}

      <g
        fill="none"
        stroke={ANIMAL_COLORS.mint}
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ filter: 'drop-shadow(0 0 9px rgba(0, 220, 130, 0.32))' }}
      >
        <path d={HEAD_PATH} strokeWidth="3.5" data-draw="true" />
        <path d={BODY_PATH} strokeWidth="3.5" data-draw="true" />
        <path d={TAIL_PATH} strokeWidth="3.25" data-draw="true" />
        {LEG_PATHS.map((path, index) => (
          <path key={`leg-${index}`} d={path} strokeWidth="2.75" data-draw="true" />
        ))}
        {TEXTURE_PATHS.map((path, index) => (
          <path
            key={`texture-${index}`}
            d={path}
            strokeWidth="1.5"
            strokeOpacity="0.55"
            data-draw="true"
          />
        ))}
        <circle cx="420" cy="158" r="12" strokeWidth="2.5" data-draw="true" />
        <circle cx="420" cy="158" r="3.5" strokeWidth="1.75" data-draw="true" />
        <circle cx="460" cy="162" r="10" strokeWidth="2.25" data-draw="true" />
        <circle cx="460" cy="162" r="3" strokeWidth="1.5" data-draw="true" />
        <path d="M432 190 C440 196 446 200 454 202" strokeWidth="2" data-draw="true" />
      </g>

      <path
        ref={routeRef}
        d={ROUTE_PATH}
        fill="none"
        stroke={ANIMAL_COLORS.mint}
        strokeWidth="1.5"
        strokeOpacity="0.28"
        strokeDasharray="3 9"
        strokeLinecap="round"
        data-pulse-route="true"
      />

      <g style={{ filter: 'drop-shadow(0 0 10px rgba(0, 220, 130, 0.9))' }}>
        <g ref={pulseRef} opacity="0" data-pulse="true">
          <circle cx="0" cy="0" r="12" fill={ANIMAL_COLORS.mint} fillOpacity="0.22" />
          <circle cx="0" cy="0" r="6" fill={ANIMAL_COLORS.white} />
        </g>
      </g>
    </svg>
  )
}
