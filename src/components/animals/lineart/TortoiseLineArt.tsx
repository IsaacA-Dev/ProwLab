import { animate } from 'animejs'
import type { JSAnimation } from 'animejs'
import { useEffect, useRef } from 'react'
import { drawLineArt, prefersReducedMotion } from '../../../animations'
import { ANIMAL_COLORS } from '../palette'
import type { AnimalSvgProps } from '../types'
import { ANIMAL_VIEWBOX } from '../types'

const PLATES = [
  'M318 166 L364 170 L380 222 L340 250 L298 222 Z',
  'M252 189 L318 166 L298 222 L242 237 Z',
  'M364 170 L430 193 L414 246 L380 222 Z',
  'M242 237 L298 222 L340 250 L332 299 L266 292 L230 258 Z',
  'M340 250 L380 222 L414 246 L422 301 L356 312 L332 299 Z',
  'M414 246 L470 272 L464 310 L422 301 Z',
]

export interface TortoiseLineArtProps extends AnimalSvgProps {
  /** Índice de la placa iluminada (se repite en módulo). */
  activePlate?: number
  /** Cambia el número para volver a dibujar el caparazón. */
  drawKey?: number
  /** Permite iluminar una placa con clic o teclado. */
  onPlateSelect?: (index: number) => void
}

/**
 * Tortuga terrestre Line-Art con placas independientes.
 *
 * Cada placa tiene data-segment y una animación de fillOpacity propia. Así el
 * componente podrá conectar el índice de una FAQ activa sin acoplarse a ella.
 */
export function TortoiseLineArt({
  title,
  className,
  activePlate = 0,
  drawKey = 0,
  onPlateSelect,
  ...props
}: TortoiseLineArtProps) {
  const svgRef = useRef<SVGSVGElement>(null)
  const drawAnimationRef = useRef<JSAnimation | null>(null)
  const plateAnimationsRef = useRef<JSAnimation[]>([])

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
      duration: 2200,
      stagger: 45,
      ease: 'inOutSine',
    })

    return () => {
      drawAnimationRef.current?.cancel()
    }
  }, [drawKey])

  useEffect(() => {
    const svgElement = svgRef.current
    const plates = svgElement?.querySelectorAll<SVGPathElement>('[data-segment]')
    if (!plates || plates.length === 0) return

    for (const animation of plateAnimationsRef.current) animation.cancel()
    plateAnimationsRef.current = []

    const normalized = ((activePlate % plates.length) + plates.length) % plates.length

    plates.forEach((plate, index) => {
      const isActive = index === normalized
      plate.style.filter = isActive
        ? 'drop-shadow(0 0 7px rgba(0, 220, 130, 0.85))'
        : 'none'

      if (prefersReducedMotion()) {
        plate.style.fillOpacity = isActive ? '0.24' : '0'
        return
      }

      plateAnimationsRef.current.push(
        animate(plate, {
          fillOpacity: isActive ? 0.24 : 0,
          duration: 360,
          ease: 'outQuad',
        }),
      )
    })

    return () => {
      for (const animation of plateAnimationsRef.current) animation.cancel()
      plateAnimationsRef.current = []
    }
  }, [activePlate])

  useEffect(() => {
    return () => {
      drawAnimationRef.current?.cancel()
      for (const animation of plateAnimationsRef.current) animation.cancel()
      plateAnimationsRef.current = []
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
      data-animal="tortoise"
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
        style={{ filter: 'drop-shadow(0 0 8px rgba(0, 220, 130, 0.26))' }}
      >
        <path
          d="M214 330 C204 276 226 212 274 177 C330 136 414 135 468 172 C510 201 526 264 512 328 C470 343 262 344 214 330 Z"
          strokeWidth="3.5"
          data-draw="true"
        />

        {PLATES.map((path, index) => (
          <path
            key={`plate-${index}`}
            d={path}
            fill={ANIMAL_COLORS.mint}
            fillOpacity="0"
            strokeWidth="2.4"
            data-segment={index}
            data-draw="true"
            role={onPlateSelect ? 'button' : undefined}
            tabIndex={onPlateSelect ? 0 : undefined}
            aria-label={onPlateSelect ? `Iluminar placa ${index + 1}` : undefined}
            onClick={onPlateSelect ? () => onPlateSelect(index) : undefined}
            onKeyDown={
              onPlateSelect
                ? (event) => {
                    if (event.key !== 'Enter' && event.key !== ' ') return
                    event.preventDefault()
                    onPlateSelect(index)
                  }
                : undefined
            }
            style={{ cursor: onPlateSelect ? 'pointer' : undefined }}
          />
        ))}

        <path
          d="M220 326 C268 340 452 338 508 320"
          strokeWidth="1.5"
          strokeOpacity="0.5"
          data-draw="true"
        />
        <path
          d="M214 296 C196 274 168 258 136 260 C108 262 92 284 104 300 C118 320 150 326 178 318 C196 314 208 306 216 300"
          strokeWidth="3.2"
          data-draw="true"
        />
        <circle cx="130" cy="283" r="5.5" strokeWidth="2" data-draw="true" />
        <path d="M104 294 C118 298 132 298 146 294" strokeWidth="2" data-draw="true" />
        <path
          d="M252 334 C250 358 244 378 230 396 C250 402 268 396 276 386 C274 368 270 350 270 336"
          strokeWidth="3"
          data-draw="true"
        />
        <path
          d="M452 330 C450 354 456 376 470 394 C446 402 428 396 422 386 C424 366 428 348 430 332"
          strokeWidth="3"
          data-draw="true"
        />
        <path
          d="M234 395 L228 402 M242 398 L240 406 M250 398 L252 406 M460 394 L468 402 M450 398 L452 406 M440 398 L438 406"
          strokeWidth="1.75"
          data-draw="true"
        />
        <path
          d="M510 320 C526 324 538 336 540 348 C526 342 514 340 502 340"
          strokeWidth="2.5"
          data-draw="true"
        />
      </g>
    </svg>
  )
}
