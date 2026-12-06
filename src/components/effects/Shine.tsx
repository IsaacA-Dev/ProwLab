import { animate } from 'animejs'
import type { JSAnimation } from 'animejs'
import { useEffect, useRef } from 'react'
import type { FocusEvent, HTMLAttributes, PointerEvent } from 'react'
import { MOTION, prefersReducedMotion } from '../../animations'
import { cn } from '../../lib/cn'

export interface ShineProps extends HTMLAttributes<HTMLDivElement> {
  /** Pulso diagonal periódico además del destello en hover/focus. */
  autoPulse?: boolean
}

const SWEEP_START = -260
const SWEEP_END = 560
const SWEEP_SPAN = SWEEP_END - SWEEP_START
const HOVER_SWEEP = 620

/**
 * Shine · reflejo cristalino diagonal.
 *
 * El haz es estrecho y suave: un gradiente de varios stops con blur contenido
 * y mezcla screen. El pulso automático descansa entre barridos y se pausa
 * mientras el cursor está encima.
 */
export function Shine({
  children,
  className,
  autoPulse = false,
  onPointerEnter,
  onPointerLeave,
  onFocusCapture,
  ...props
}: ShineProps) {
  const beamRef = useRef<HTMLSpanElement>(null)
  const autoAnimation = useRef<JSAnimation | null>(null)
  const hoverAnimation = useRef<JSAnimation | null>(null)
  const beamPosition = useRef(SWEEP_START)

  useEffect(() => {
    autoAnimation.current?.cancel()
    autoAnimation.current = null
    beamPosition.current = SWEEP_START

    const beam = beamRef.current
    if (beam) beam.style.transform = `translateX(${SWEEP_START}%)`

    if (!autoPulse || prefersReducedMotion() || !beam) return

    autoAnimation.current = animate(beam, {
      translateX: [`${SWEEP_START}%`, `${SWEEP_END}%`],
      duration: 1000,
      delay: 1200,
      loop: true,
      loopDelay: 4800,
      ease: 'inOutSine',
      onUpdate: (self) => {
        beamPosition.current = SWEEP_START + self.iterationProgress * SWEEP_SPAN
      },
    })

    return () => {
      autoAnimation.current?.cancel()
      autoAnimation.current = null
    }
  }, [autoPulse])

  useEffect(() => {
    return () => {
      hoverAnimation.current?.cancel()
      autoAnimation.current?.cancel()
    }
  }, [])

  const sweep = () => {
    const beam = beamRef.current
    if (prefersReducedMotion() || !beam) return

    autoAnimation.current?.pause()
    hoverAnimation.current?.cancel()

    // Si el haz ya terminó su recorrido (o descansa fuera de pantalla), el
    // nuevo barrido empieza desde el borde; si va a mitad, continúa desde ahí
    // sin retroceder visiblemente.
    const from =
      beamPosition.current >= SWEEP_END - 1 ? SWEEP_START : beamPosition.current
    beamPosition.current = from
    beam.style.transform = `translateX(${from}%)`

    const distance = Math.max(0, SWEEP_END - from)
    hoverAnimation.current = animate(beam, {
      translateX: `${SWEEP_END}%`,
      duration: Math.max(180, (distance / SWEEP_SPAN) * HOVER_SWEEP),
      ease: MOTION.ease.enter,
      onUpdate: (self) => {
        beamPosition.current = from + self.progress * distance
      },
      onComplete: () => {
        beamPosition.current = SWEEP_START
        beam.style.transform = `translateX(${SWEEP_START}%)`
        hoverAnimation.current = null
        if (autoPulse) autoAnimation.current?.restart()
      },
    })
  }

  const handlePointerEnter = (event: PointerEvent<HTMLDivElement>) => {
    onPointerEnter?.(event)
    if (event.pointerType === 'touch') return
    sweep()
  }

  const handlePointerLeave = (event: PointerEvent<HTMLDivElement>) => {
    onPointerLeave?.(event)
    // El barrido en curso termina solo y reanuda el pulso automático; no se
    // reinicia aquí para no solapar dos animaciones sobre el mismo haz.
  }

  const handleFocusCapture = (event: FocusEvent<HTMLDivElement>) => {
    onFocusCapture?.(event)
    sweep()
  }

  return (
    <div
      {...props}
      className={cn(
        'group relative isolate overflow-hidden rounded-2xl border border-pure-white/10 bg-petrol-green/20',
        className,
      )}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onFocusCapture={handleFocusCapture}
      data-effect="shine"
    >
      {children}

      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-[inherit]"
      >
        <span className="absolute inset-y-[-38%] left-0 w-[18%] rotate-[20deg]">
          <span
            ref={beamRef}
            className="shine-beam block h-full w-full opacity-80 blur-[10px]"
            style={{ transform: 'translateX(-260%)' }}
          />
        </span>
      </span>
    </div>
  )
}
