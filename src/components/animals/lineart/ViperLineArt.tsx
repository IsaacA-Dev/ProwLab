import { useEffect, useRef } from 'react'
import type { JSAnimation } from 'animejs'
import { drawLineArt, prefersReducedMotion } from '../../../animations'
import { ANIMAL_COLORS } from '../palette'
import type { AnimalSvgProps } from '../types'
import { ANIMAL_VIEWBOX } from '../types'

const BODY_PATH =
  'M500 165 C458 132 402 138 374 178 C338 229 386 268 350 309 C314 350 235 326 204 367 C175 405 230 436 289 417 C348 398 386 360 439 352 C490 344 528 366 564 344'
const HEAD_PATH =
  'M500 140 C530 128 566 134 582 152 C594 168 580 184 556 190 C530 196 502 184 492 166 C486 154 490 146 500 140 Z'
const MOUTH_PATH = 'M580 160 C566 168 552 170 538 168'
const TONGUE_PATH = 'M580 166 C596 174 606 172 616 162 M603 168 L612 182 M609 166 L622 170'

export interface ViperLineArtProps extends AnimalSvgProps {
  /** Cambia el número para volver a dibujar la víbora. */
  drawKey?: number
}

/**
 * Víbora estilizada en Line-Art.
 *
 * El cuerpo es un trazo continuo violeta que se revela con svg.createDrawable.
 * La cabeza, el ojo y la lengua completan la lectura anatómica.
 */
export function ViperLineArt({ title, className, drawKey = 0, ...props }: ViperLineArtProps) {
  const svgRef = useRef<SVGSVGElement>(null)
  const animationRef = useRef<JSAnimation | null>(null)

  useEffect(() => {
    const svgElement = svgRef.current
    if (!svgElement) return

    animationRef.current?.cancel()
    const targets = svgElement.querySelectorAll<SVGGeometryElement>('[data-draw]')
    if (targets.length === 0) return

    if (prefersReducedMotion()) {
      for (const target of targets) {
        target.style.strokeDasharray = 'none'
        target.style.strokeDashoffset = '0'
      }
      return
    }

    animationRef.current = drawLineArt(targets, {
      duration: 2300,
      stagger: 110,
      ease: 'inOutSine',
    })

    return () => {
      animationRef.current?.cancel()
    }
  }, [drawKey])

  return (
    <svg
      ref={svgRef}
      viewBox={ANIMAL_VIEWBOX}
      preserveAspectRatio="xMidYMid meet"
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      className={className}
      data-animal="viper"
      data-technique="line-art"
      data-lineart="true"
      {...props}
    >
      {title ? <title>{title}</title> : null}

      <g
        fill="none"
        stroke={ANIMAL_COLORS.ultraviolet}
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ filter: 'drop-shadow(0 0 9px rgba(168, 85, 247, 0.38))' }}
      >
        <path
          d={BODY_PATH}
          strokeWidth="16"
          strokeOpacity="0.92"
          data-draw="true"
        />
        <path d={BODY_PATH} strokeWidth="2" strokeOpacity="0.5" data-draw="true" />
        <path d={HEAD_PATH} strokeWidth="3.5" data-draw="true" />
        <path d={MOUTH_PATH} strokeWidth="2.5" strokeOpacity="0.8" data-draw="true" />
        <circle cx="548" cy="158" r="6.5" strokeWidth="2.5" data-draw="true" />
        <path d="M548 151.5 L548 164.5" strokeWidth="2" data-draw="true" />
        <path d={TONGUE_PATH} strokeWidth="2.25" strokeOpacity="0.9" data-draw="true" />
      </g>
    </svg>
  )
}
