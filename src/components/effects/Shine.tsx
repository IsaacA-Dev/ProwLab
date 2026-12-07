import { animate } from 'animejs'
import type { JSAnimation } from 'animejs'
import { useEffect, useRef } from 'react'
import type { FocusEvent, HTMLAttributes, PointerEvent } from 'react'
import { MOTION, prefersReducedMotion } from '../../animations'
import { cn } from '../../lib/cn'

export interface ShineProps extends HTMLAttributes<HTMLDivElement> {
  /** Pulso diagonal periódico además del destello en hover/focus. Solo sandbox. */
  autoPulse?: boolean
}

const SWEEP_START = -260
const SWEEP_END = 560
const SWEEP_SPAN = SWEEP_END - SWEEP_START
const HOVER_SWEEP = 620

/**
 * Shine · reflejo cristalino diagonal de un solo barrido.
 *
 * El haz mide 18% del ancho, vive fuera del área en reposo y se apaga al
 * terminar el barrido. En la landing nunca se activa `autoPulse`: el pulso
 * automático queda reservado al banco de pruebas.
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
  const autoPulseRef = useRef(autoPulse)

  useEffect(() => {
    autoPulseRef.current = autoPulse
  }, [autoPulse])

  useEffect(() => {
    autoAnimation.current?.cancel()
    autoAnimation.current = null
    beamPosition.current = SWEEP_START

    const beam = beamRef.current
    if (!beam) return

    beam.style.transform = `translateX(${SWEEP_START}%)`

    if (!autoPulse || prefersReducedMotion()) {
      beam.style.opacity = '0'
      return
    }

    beam.style.opacity = '1'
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

    // Si el haz ya terminó el recorrido, el nuevo barrido empieza desde el
    // borde; si va a mitad, continúa desde ahí sin retroceder visiblemente.
    const from =
      beamPosition.current >= SWEEP_END - 1 ? SWEEP_START : beamPosition.current
    beamPosition.current = from
    beam.style.transform = `translateX(${from}%)`
    beam.style.opacity = '1'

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

        if (autoPulseRef.current) {
          beam.style.opacity = '1'
          autoAnimation.current?.restart()
        } else {
          // Sin residuo: el haz vuelve a estar fuera del área y transparente.
          beam.style.opacity = '0'
        }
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
    // El barrido en curso termina solo y se apaga; no se reinicia aquí.
  }

  const handleFocusCapture = (event: FocusEvent<HTMLDivElement>) => {
    onFocusCapture?.(event)
    sweep()
  }

  return (
    <div
      {...props}
      className={cn('group relative isolate overflow-hidden', className)}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onFocusCapture={handleFocusCapture}
      data-effect="shine"
    >
      {children}

      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
      >
        <span className="absolute inset-y-[-38%] left-0 w-[18%] rotate-[20deg]">
          <span
            ref={beamRef}
            className="shine-beam block h-full w-full opacity-0 blur-[10px]"
            style={{ transform: 'translateX(-260%)' }}
          />
        </span>
      </span>
    </div>
  )
}
