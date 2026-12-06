import { animate } from 'animejs'
import type { JSAnimation } from 'animejs'
import { useEffect, useRef } from 'react'
import type { HTMLAttributes, PointerEvent } from 'react'
import { prefersReducedMotion } from '../../animations'
import { cn } from '../../lib/cn'

export interface ShineProps extends HTMLAttributes<HTMLDivElement> {
  /** Pulso diagonal periódico además del destello en hover. */
  autoPulse?: boolean
}

const SWEEP_KEYFRAMES = ['-180%', '500%'] as const

/**
 * Shine · barrido diagonal de luz.
 *
 * El hover usa Anime.js para lanzar un único sweep. El pulso automático es
 * un loop con loopDelay largo, pausado mientras el cursor está encima.
 */
export function Shine({
  children,
  className,
  autoPulse = false,
  onPointerEnter,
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
      duration: 1000,
      delay: 1400,
      loop: true,
      loopDelay: 4200,
      ease: 'inOutQuad',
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

  const handlePointerEnter = (event: PointerEvent<HTMLDivElement>) => {
    onPointerEnter?.(event)
    if (prefersReducedMotion() || !beamRef.current) return

    autoAnimation.current?.pause()
    hoverAnimation.current?.cancel()
    hoverAnimation.current = animate(beamRef.current, {
      translateX: [...SWEEP_KEYFRAMES],
      duration: 920,
      ease: 'inOutQuad',
      onComplete: () => {
        if (autoPulse) autoAnimation.current?.restart()
      },
    })
  }

  return (
    <div
      {...props}
      className={cn(
        'group relative isolate overflow-hidden rounded-2xl border border-pure-white/10 bg-petrol-green/20',
        className,
      )}
      onPointerEnter={handlePointerEnter}
      data-effect="shine"
    >
      {children}

      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-[inherit]"
      >
        <span className="absolute inset-y-[-80%] left-0 w-[30%] rotate-[18deg]">
          <span
            ref={beamRef}
            className="block h-full w-full bg-gradient-to-r from-transparent via-pure-white/55 to-transparent blur-md will-change-transform"
            style={{ transform: 'translateX(-180%)' }}
          />
        </span>
      </span>
    </div>
  )
}
