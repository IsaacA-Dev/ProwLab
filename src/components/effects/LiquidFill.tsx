import { animate } from 'animejs'
import type { JSAnimation } from 'animejs'
import { useEffect, useRef } from 'react'
import type { ButtonHTMLAttributes, FocusEvent, PointerEvent } from 'react'
import { MOTION, prefersReducedMotion } from '../../animations'
import { cn } from '../../lib/cn'

export type LiquidFillProps = ButtonHTMLAttributes<HTMLButtonElement>

type InteractionState = {
  hover: boolean
  focus: boolean
}

/**
 * Liquid Fill · tanque ultravioleta con dos crestas senoidales desfasadas.
 *
 * El fluido asciende desde abajo con una curva orgánica; las olas se desplazan
 * en direcciones opuestas mientras el nivel sube. El cuerpo del líquido usa un
 * violeta profundo para conservar contraste AA con el texto blanco.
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
  const waveARef = useRef<SVGSVGElement>(null)
  const waveBRef = useRef<SVGSVGElement>(null)
  const fillAnimation = useRef<JSAnimation | null>(null)
  const waveAAnimation = useRef<JSAnimation | null>(null)
  const waveBAnimation = useRef<JSAnimation | null>(null)
  const interaction = useRef<InteractionState>({ hover: false, focus: false })
  const filled = useRef(false)

  useEffect(() => {
    return () => {
      fillAnimation.current?.cancel()
      waveAAnimation.current?.cancel()
      waveBAnimation.current?.cancel()
    }
  }, [])

  const startWaves = () => {
    const waveA = waveARef.current
    const waveB = waveBRef.current
    if (!waveA || !waveB) return

    if (!waveAAnimation.current) {
      waveAAnimation.current = animate(waveA, {
        translateX: ['0%', '-50%'],
        duration: 2800,
        ease: 'linear',
        loop: true,
      })
    } else {
      waveAAnimation.current.play()
    }

    if (!waveBAnimation.current) {
      waveBAnimation.current = animate(waveB, {
        translateX: ['-50%', '0%'],
        duration: 3500,
        ease: 'linear',
        loop: true,
      })
    } else {
      waveBAnimation.current.play()
    }
  }

  const pauseWaves = () => {
    waveAAnimation.current?.pause()
    waveBAnimation.current?.pause()
  }

  const syncActiveState = () => {
    const nextActive = interaction.current.hover || interaction.current.focus
    const liquid = liquidRef.current
    if (!liquid || nextActive === filled.current) return

    filled.current = nextActive

    if (prefersReducedMotion()) {
      liquid.style.transform = nextActive ? 'translateY(0%)' : 'translateY(100%)'
      pauseWaves()
      return
    }

    if (nextActive) startWaves()

    // `cancel()` detiene el tween sin revertir el transform: el nuevo tween
    // arranca desde la altura exacta en la que iba el líquido.
    fillAnimation.current?.cancel()
    fillAnimation.current = animate(liquid, {
      translateY: nextActive ? '0%' : '100%',
      duration: nextActive ? MOTION.duration.liquid : MOTION.duration.liquidExit,
      ease: nextActive ? MOTION.ease.liquid : MOTION.ease.liquidExit,
      onComplete: () => {
        if (!interaction.current.hover && !interaction.current.focus) pauseWaves()
      },
    })
  }

  const handlePointerEnter = (event: PointerEvent<HTMLButtonElement>) => {
    onPointerEnter?.(event)
    if (disabled || event.pointerType === 'touch') return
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
    // Solo el foco de teclado llena el tanque: en táctil el foco por tap no
    // debe dejar el líquido "pegado" en estado hover.
    interaction.current.focus = event.currentTarget.matches(':focus-visible')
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
        'group relative isolate inline-flex min-h-14 items-center justify-center overflow-hidden rounded-full border border-neon-mint bg-obsidian px-8 py-3 text-sm font-semibold tracking-[0.01em] text-pure-white shadow-[0_0_28px_-14px_rgba(0,220,130,0.65)] transition-[box-shadow,border-color,scale] duration-150 ease-out-strong hover:border-ultraviolet/70 hover:shadow-[0_0_40px_-12px_rgba(168,85,247,0.55)] focus-visible:border-ultraviolet active:scale-[0.985] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:border-neon-mint disabled:hover:shadow-[0_0_28px_-14px_rgba(0,220,130,0.65)]',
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
          className="absolute inset-x-0 bottom-0 h-[calc(100%+1.5rem)] will-change-transform"
          style={{ transform: 'translateY(100%)' }}
        >
          <span className="absolute inset-x-0 top-5 bottom-0 bg-[linear-gradient(180deg,#7c3aed_0%,#6d28d9_36%,#5b21b6_72%,#4c1d95_100%)]">
            <span className="absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-white/10 to-transparent" />
            <span className="absolute inset-x-4 bottom-3 h-px bg-white/10" />
          </span>

          <svg
            ref={waveARef}
            viewBox="0 0 600 40"
            preserveAspectRatio="none"
            className="absolute -top-1 left-0 h-9 w-[200%] will-change-transform"
          >
            <path
              d="M0 24 C 25 8 50 8 75 24 S 125 40 150 24 S 200 8 225 24 S 275 40 300 24 S 350 8 375 24 S 425 40 450 24 S 500 8 525 24 S 575 40 600 24 V 40 H 0 Z"
              className="fill-ultraviolet"
            />
            <path
              d="M0 24 C 25 8 50 8 75 24 S 125 40 150 24 S 200 8 225 24 S 275 40 300 24 S 350 8 375 24 S 425 40 450 24 S 500 8 525 24 S 575 40 600 24"
              fill="none"
              stroke="rgba(255,255,255,0.38)"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          <svg
            ref={waveBRef}
            viewBox="0 0 600 40"
            preserveAspectRatio="none"
            className="absolute -top-2 left-0 h-9 w-[200%] opacity-70 will-change-transform"
          >
            <path
              d="M0 26 C 25 14 50 14 75 26 S 125 38 150 26 S 200 14 225 26 S 275 38 300 26 S 350 14 375 26 S 425 38 450 26 S 500 14 525 26 S 575 38 600 26 V 40 H 0 Z"
              className="fill-[#6d28d9]"
            />
          </svg>

          <span className="absolute -top-1 inset-x-0 h-px bg-white/25 blur-[0.5px]" />
        </span>
      </span>

      <span className="relative z-10 flex items-center justify-center gap-2 [text-shadow:0_1px_2px_rgba(9,11,16,0.45)]">
        {children}
      </span>
    </button>
  )
}
