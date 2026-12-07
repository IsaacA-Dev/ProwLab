import { animate } from 'animejs'
import type { JSAnimation } from 'animejs'
import { useEffect, useRef } from 'react'
import type { ButtonHTMLAttributes, KeyboardEvent, PointerEvent } from 'react'
import { MOTION, prefersReducedMotion } from '../../animations'
import { cn } from '../../lib/cn'

const RIPPLE_COLORS = {
  mint: 'var(--color-mint)',
  purple: 'var(--color-violet)',
} as const

export type RippleColor = keyof typeof RIPPLE_COLORS

export interface RippleProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  rippleColor?: RippleColor
  /** Quita el estilo de control para integrar el efecto en filas o pasos. */
  unstyled?: boolean
}

/**
 * Ripple · onda expansiva desde el punto exacto de interacción.
 *
 * El relleno radial se queda en un máximo del 18% y el aro mide 1 px. La
 * capa de ondas queda recortada por el control, de modo que nada desborda la
 * fila. Enter/Space lanzan la onda desde el centro geométrico y los nodos se
 * eliminan del DOM al terminar.
 */
export function Ripple({
  children,
  className,
  rippleColor = 'mint',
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
    const color = RIPPLE_COLORS[rippleColor]

    /**
     * Dos capas: un relleno amplio que tiñe el control y un núcleo con aro que
     * permanece dentro de la altura. Ambos viven dentro de una capa con
     * `overflow-hidden`; el nodo se elimina al terminar la animación.
     */
    const fill = document.createElement('span')
    fill.className = 'pointer-events-none absolute rounded-full'
    fill.style.width = `${radius * 2}px`
    fill.style.height = `${radius * 2}px`
    fill.style.left = `${x - radius}px`
    fill.style.top = `${y - radius}px`
    fill.style.background = `radial-gradient(circle, color-mix(in srgb, ${color} 18%, transparent) 0%, color-mix(in srgb, ${color} 9%, transparent) 48%, transparent 72%)`
    fill.style.opacity = '0'
    fill.style.willChange = 'transform, opacity'
    layer.appendChild(fill)

    const coreSize = Math.max(rect.height * 2.2, 88)
    const core = document.createElement('span')
    core.className = 'pointer-events-none absolute rounded-full'
    core.style.width = `${coreSize}px`
    core.style.height = `${coreSize}px`
    core.style.left = `${x - coreSize / 2}px`
    core.style.top = `${y - coreSize / 2}px`
    core.style.border = `1px solid color-mix(in srgb, ${color} 55%, transparent)`
    core.style.background = `radial-gradient(circle, transparent 58%, color-mix(in srgb, ${color} 12%, transparent) 70%, transparent 84%)`
    core.style.opacity = '0'
    core.style.willChange = 'transform, opacity'
    layer.appendChild(core)

    const animateNode = (
      node: HTMLSpanElement,
      options: { scale: [number, number]; opacity: [number, number, number]; duration: number },
    ) => {
      let animation: JSAnimation | null = null
      animation = animate(node, {
        ...options,
        ease: MOTION.ease.enter,
        onComplete: () => {
          node.remove()
          if (animation) animationsRef.current.delete(animation)
        },
      })
      animationsRef.current.add(animation)
    }

    animateNode(fill, {
      scale: [0.06, 1],
      opacity: [1, 0.55, 0],
      duration: 520,
    })
    animateNode(core, {
      scale: [0.15, 1],
      opacity: [1, 0.55, 0],
      duration: 380,
    })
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
        'group relative isolate flex min-h-14 w-full items-center justify-center overflow-hidden text-sm font-semibold text-ink transition-[background-color,border-color,scale] duration-150 ease-out-strong select-none disabled:pointer-events-none disabled:opacity-50',
        unstyled
          ? 'active:scale-[0.997]'
          : 'rounded-xs border border-[color:var(--hairline-strong)] bg-transparent px-6 py-3 hover:[border-color:color-mix(in_srgb,var(--color-ink)_32%,transparent)] hover:bg-white/[0.02] active:scale-[0.985]',
        className,
      )}
      onPointerDown={handlePointerDown}
      onKeyDown={handleKeyDown}
      data-effect="ripple"
      data-ripple-color={rippleColor}
      {...props}
    >
      <span
        ref={rippleLayerRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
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
