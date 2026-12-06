import { animate } from 'animejs'
import type { JSAnimation } from 'animejs'
import { useEffect, useRef } from 'react'
import type { ButtonHTMLAttributes, KeyboardEvent, PointerEvent } from 'react'
import { prefersReducedMotion } from '../../animations'
import { cn } from '../../lib/cn'

const RIPPLE_COLORS = {
  mint: 'var(--color-neon-mint)',
  purple: 'var(--color-ultraviolet)',
} as const

export type RippleColor = keyof typeof RIPPLE_COLORS

export interface RippleProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  rippleColor?: RippleColor
  /** Quita el estilo de tarjeta para integrar el efecto en filas o pasos. */
  unstyled?: boolean
}

/**
 * Ripple · onda expansiva desde el punto exacto de interacción.
 *
 * Los nodos de onda se crean fuera del ciclo de render de React y se animan
 * con Anime.js. Enter/Space generan una onda desde el centro.
 */
export function Ripple({
  children,
  className,
  rippleColor = 'purple',
  unstyled = false,
  disabled,
  onPointerDown,
  onKeyDown,
  ...props
}: RippleProps) {
  const rippleLayerRef = useRef<HTMLSpanElement>(null)
  const animationsRef = useRef<Set<JSAnimation>>(new Set())

  useEffect(() => {
    const animations = animationsRef.current
    const layer = rippleLayerRef.current

    return () => {
      for (const animation of animations) animation.cancel()
      animations.clear()
      layer?.replaceChildren()
    }
  }, [])

  const spawnRippleAt = (clientX: number, clientY: number) => {
    const layer = rippleLayerRef.current
    if (!layer || prefersReducedMotion()) return

    const rect = layer.getBoundingClientRect()
    const x = Math.min(Math.max(clientX - rect.left, 0), rect.width)
    const y = Math.min(Math.max(clientY - rect.top, 0), rect.height)
    const radius = Math.hypot(Math.max(x, rect.width - x), Math.max(y, rect.height - y))

    const ripple = document.createElement('span')
    ripple.className = 'pointer-events-none absolute rounded-full'
    ripple.style.width = `${radius * 2}px`
    ripple.style.height = `${radius * 2}px`
    ripple.style.left = `${x - radius}px`
    ripple.style.top = `${y - radius}px`
    ripple.style.backgroundColor = RIPPLE_COLORS[rippleColor]
    ripple.style.mixBlendMode = 'screen'
    layer.appendChild(ripple)

    let animation: JSAnimation | null = null
    animation = animate(ripple, {
      scale: [0, 1],
      opacity: [0.55, 0],
      duration: 760,
      ease: 'outCubic',
      onComplete: () => {
        ripple.remove()
        if (animation) animationsRef.current.delete(animation)
      },
    })
    animationsRef.current.add(animation)
  }

  const handlePointerDown = (event: PointerEvent<HTMLButtonElement>) => {
    onPointerDown?.(event)
    if (disabled || event.defaultPrevented || event.button > 0) return
    spawnRippleAt(event.clientX, event.clientY)
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    onKeyDown?.(event)
    if (disabled || event.defaultPrevented || event.repeat) return
    if (event.key !== 'Enter' && event.key !== ' ') return

    const layer = rippleLayerRef.current
    if (!layer) return
    const rect = layer.getBoundingClientRect()
    spawnRippleAt(rect.left + rect.width / 2, rect.top + rect.height / 2)
  }

  return (
    <button
      type="button"
      disabled={disabled}
      className={cn(
        'group relative isolate inline-flex min-h-14 w-full items-center justify-center overflow-hidden text-sm font-semibold text-pure-white transition-[background-color,border-color,transform] duration-300 select-none disabled:pointer-events-none disabled:opacity-50',
        unstyled
          ? 'bg-transparent p-0 text-left'
          : 'rounded-2xl border border-pure-white/15 bg-petrol-green/40 px-6 py-3 hover:border-neon-mint/50 hover:bg-petrol-green/60 active:scale-[0.995]',
        className,
      )}
      onPointerDown={handlePointerDown}
      onKeyDown={handleKeyDown}
      data-effect="ripple"
      {...props}
    >
      <span
        ref={rippleLayerRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden rounded-[inherit]"
      />
      <span
        className={cn(
          'relative z-10 flex items-center justify-center gap-2',
          unstyled && 'w-full',
        )}
      >
        {children}
      </span>
    </button>
  )
}
