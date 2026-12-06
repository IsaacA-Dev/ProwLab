import { animate } from 'animejs'
import type { JSAnimation } from 'animejs'
import { useEffect, useRef } from 'react'
import type { FocusEvent, HTMLAttributes, PointerEvent } from 'react'
import { prefersReducedMotion } from '../../animations'
import { cn } from '../../lib/cn'

export interface ShineProps extends HTMLAttributes<HTMLDivElement> {
  /** Pulso diagonal periódico además del destello en hover/focus. */
  autoPulse?: boolean
}

const SWEEP_KEYFRAMES = ['-260%', '560%'] as const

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

  useEffect(() => {
    autoAnimation.current?.cancel()
    autoAnimation.current = null

    if (!autoPulse || prefersReducedMotion() || !beamRef.current) return

    autoAnimation.current = animate(beamRef.current, {
      translateX: [...SWEEP_KEYFRAMES],
      duration: 1250,
      delay: 1200,
      loop: true,
      loopDelay: 4800,
      ease: 'inOutSine',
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
    if (prefersReducedMotion() || !beamRef.current) return

    autoAnimation.current?.pause()
    hoverAnimation.current?.cancel()
    hoverAnimation.current = animate(beamRef.current, {
      translateX: [...SWEEP_KEYFRAMES],
      duration: 1050,
      ease: 'inOutCubic',
      onComplete: () => {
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
    if (event.pointerType === 'touch') return
    if (autoPulse) autoAnimation.current?.restart()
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
            className="shine-beam block h-full w-full opacity-80 blur-[10px] will-change-transform"
            style={{ transform: 'translateX(-260%)' }}
          />
        </span>
      </span>
    </div>
  )
}
