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

/** Lee el translateY computado para que una interrupción no salte a seco. */
function readTranslateY(node: HTMLElement): number {
  const transform = window.getComputedStyle(node).transform
  if (!transform || transform === 'none') return 0

  try {
    return new DOMMatrixReadOnly(transform).m42
  } catch {
    return 0
  }
}

/**
 * Liquid Fill · tanque rectangular con dos crestas senoidales desfasadas.
 *
 * En reposo es un control mate de 56 px: borde hairline de 1 px, fondo
 * obsidiana y texto en tinta. Al interactuar, el fluido petróleo asciende con
 * una cresta violeta de 1 px. La salida es más corta que la entrada y una
 * nueva interacción continúa desde la altura computada, sin reiniciar el nivel.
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
      fillAnimation.current?.cancel()
      fillAnimation.current = null
      liquid.style.transform = nextActive ? 'translateY(0%)' : 'translateY(100%)'
      pauseWaves()
      return
    }

    if (nextActive) startWaves()

    // La altura visible se mide antes de cancelar el tween anterior. `cancel()`
    // no revierte el transform: el nuevo tween arranca exactamente desde ahí.
    const height = liquid.offsetHeight
    const currentY = readTranslateY(liquid)
    const from = height > 0 ? (currentY / height) * 100 : nextActive ? 100 : 0

    fillAnimation.current?.cancel()
    fillAnimation.current = animate(liquid, {
      translateY: [`${from}%`, nextActive ? '0%' : '100%'],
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
    interaction.current.hover = false
    syncActiveState()
  }

  const handleFocus = (event: FocusEvent<HTMLButtonElement>) => {
    onFocus?.(event)
    if (disabled) return
    // Solo el foco de teclado llena el tanque: el foco de un tap no debe dejar
    // el líquido pegado en estado hover.
    interaction.current.focus = event.currentTarget.matches(':focus-visible')
    syncActiveState()
  }

  const handleBlur = (event: FocusEvent<HTMLButtonElement>) => {
    onBlur?.(event)
    interaction.current.focus = false
    syncActiveState()
  }

  return (
    <button
      type="button"
      disabled={disabled}
      className={cn(
        'group relative isolate inline-flex min-h-14 items-center justify-center overflow-hidden rounded-xs border border-[color:var(--hairline-strong)] bg-obsidian px-8 py-3 text-sm font-semibold tracking-[0.01em] text-ink transition-[border-color,background-color,color,scale] duration-150 ease-out-strong',
        'hover:[border-color:color-mix(in_srgb,var(--color-violet)_70%,transparent)]',
        'focus-visible:[border-color:color-mix(in_srgb,var(--color-violet)_70%,transparent)]',
        'active:scale-[0.985] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:[border-color:var(--hairline-strong)]',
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
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <span
          ref={liquidRef}
          className="absolute inset-x-0 bottom-0 h-[calc(100%+1.5rem)]"
          style={{ transform: 'translateY(100%)' }}
        >
          <span
            className="absolute inset-x-0 top-5 bottom-0 bg-[linear-gradient(180deg,var(--color-petrol)_0%,var(--color-petrol-deep)_100%)]"
          />

          <svg
            ref={waveBRef}
            viewBox="0 0 600 40"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="absolute -top-2 left-0 h-9 w-[200%] opacity-80"
          >
            <path
              d="M0 26 C 25 14 50 14 75 26 S 125 38 150 26 S 200 14 225 26 S 275 38 300 26 S 350 14 375 26 S 425 38 450 26 S 500 14 525 26 S 575 38 600 26 V 40 H 0 Z"
              style={{ fill: 'var(--color-petrol-deep)' }}
            />
          </svg>

          <svg
            ref={waveARef}
            viewBox="0 0 600 40"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="absolute -top-1 left-0 h-9 w-[200%]"
          >
            <path
              d="M0 24 C 25 8 50 8 75 24 S 125 40 150 24 S 200 8 225 24 S 275 40 300 24 S 350 8 375 24 S 425 40 450 24 S 500 8 525 24 S 575 40 600 24 V 40 H 0 Z"
              style={{ fill: 'var(--color-petrol)' }}
            />
            <path
              d="M0 24 C 25 8 50 8 75 24 S 125 40 150 24 S 200 8 225 24 S 275 40 300 24 S 350 8 375 24 S 425 40 450 24 S 500 8 525 24 S 575 40 600 24"
              fill="none"
              strokeWidth="1"
              strokeOpacity="0.7"
              vectorEffect="non-scaling-stroke"
              style={{ stroke: 'var(--color-violet)' }}
            />
          </svg>
        </span>
      </span>

      <span className="relative z-10 flex items-center justify-center gap-2">
        {children}
      </span>
    </button>
  )
}
