import { animate } from 'animejs'
import type { JSAnimation } from 'animejs'
import { useEffect, useRef } from 'react'
import type { ButtonHTMLAttributes, FocusEvent, PointerEvent } from 'react'
import { prefersReducedMotion } from '../../animations'
import { cn } from '../../lib/cn'

export type LiquidFillProps = ButtonHTMLAttributes<HTMLButtonElement>

type InteractionState = {
  hover: boolean
  focus: boolean
  active: boolean
}

/**
 * Liquid Fill · botón con borde neón y relleno líquido ultravioleta.
 *
 * Anime.js anima la altura visible del fluido y el desplazamiento lateral de
 * la ola. La ola se pausa al salir y se reanuda en la siguiente interacción.
 */
export function LiquidFill({
  children,
  className,
  disabled,
  onPointerEnter,
  onPointerLeave,
  onFocus,
  onBlur,
  ...props
}: LiquidFillProps) {
  const liquidRef = useRef<HTMLSpanElement>(null)
  const waveRef = useRef<SVGSVGElement>(null)
  const fillAnimation = useRef<JSAnimation | null>(null)
  const waveAnimation = useRef<JSAnimation | null>(null)
  const interaction = useRef<InteractionState>({ hover: false, focus: false, active: false })

  useEffect(() => {
    return () => {
      fillAnimation.current?.cancel()
      waveAnimation.current?.cancel()
    }
  }, [])

  const startWave = () => {
    const wave = waveRef.current
    const liquid = liquidRef.current
    if (!wave || !liquid) return

    if (waveAnimation.current) {
      waveAnimation.current.play()
      return
    }

    waveAnimation.current = animate(wave, {
      translateX: [0, -liquid.offsetWidth],
      duration: 2800,
      ease: 'linear',
      loop: true,
    })
  }

  const syncActiveState = () => {
    const nextActive = interaction.current.hover || interaction.current.focus
    if (interaction.current.active === nextActive) return
    interaction.current.active = nextActive

    const liquid = liquidRef.current
    if (!liquid) return

    if (prefersReducedMotion()) {
      liquid.style.transform = nextActive ? 'translateY(0%)' : 'translateY(100%)'
      waveAnimation.current?.pause()
      return
    }

    fillAnimation.current?.pause()
    fillAnimation.current = animate(liquid, {
      translateY: nextActive ? '0%' : '100%',
      duration: nextActive ? 640 : 440,
      ease: nextActive ? 'outQuart' : 'inQuart',
    })

    if (nextActive) {
      startWave()
    } else {
      waveAnimation.current?.pause()
    }
  }

  const handlePointerEnter = (event: PointerEvent<HTMLButtonElement>) => {
    onPointerEnter?.(event)
    if (disabled) return
    interaction.current.hover = true
    syncActiveState()
  }

  const handlePointerLeave = (event: PointerEvent<HTMLButtonElement>) => {
    onPointerLeave?.(event)
    if (disabled) return
    interaction.current.hover = false
    syncActiveState()
  }

  const handleFocus = (event: FocusEvent<HTMLButtonElement>) => {
    onFocus?.(event)
    if (disabled) return
    interaction.current.focus = true
    syncActiveState()
  }

  const handleBlur = (event: FocusEvent<HTMLButtonElement>) => {
    onBlur?.(event)
    if (disabled) return
    interaction.current.focus = false
    syncActiveState()
  }

  return (
    <button
      type="button"
      disabled={disabled}
      className={cn(
        'group relative isolate inline-flex min-h-14 items-center justify-center overflow-hidden rounded-full border border-neon-mint bg-obsidian px-8 py-3 text-sm font-semibold tracking-[0.01em] text-pure-white shadow-[0_0_28px_-14px_rgba(0,220,130,0.65)] transition-[box-shadow,border-color] duration-300 hover:shadow-[0_0_36px_-8px_rgba(0,220,130,0.45)] disabled:cursor-not-allowed disabled:opacity-50',
        className,
      )}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onFocus={handleFocus}
      onBlur={handleBlur}
      data-effect="liquid-fill"
      {...props}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden rounded-[inherit]"
      >
        <span
          ref={liquidRef}
          className="absolute inset-x-0 bottom-0 h-[200%] will-change-transform"
          style={{ transform: 'translateY(100%)' }}
        >
          <svg
            ref={waveRef}
            viewBox="0 0 600 40"
            preserveAspectRatio="none"
            className="absolute -top-px left-0 h-8 w-[200%] will-change-transform"
          >
            <path
              d="M0 25 C 50 3 100 3 150 25 S 250 47 300 25 S 400 3 450 25 S 550 47 600 25 V 40 H 0 Z"
              className="fill-ultraviolet"
            />
          </svg>
          <span className="absolute inset-x-0 top-6 bottom-0 bg-ultraviolet" />
        </span>
      </span>

      <span className="relative z-10 flex items-center justify-center gap-2">{children}</span>
    </button>
  )
}
