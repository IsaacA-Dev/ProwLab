import type { CSSProperties, HTMLAttributes, PointerEvent } from 'react'
import { prefersReducedMotion } from '../../animations'
import { cn } from '../../lib/cn'

const GLOW_COLORS = {
  mint: 'var(--color-neon-mint)',
  purple: 'var(--color-ultraviolet)',
} as const

export type GlowColor = keyof typeof GLOW_COLORS

export interface GlowBorderProps extends HTMLAttributes<HTMLDivElement> {
  glowColor?: GlowColor
}

/**
 * Glow Border · tarjeta con borde y aura que siguen el cursor.
 *
 * Las coordenadas se escriben como CSS custom properties para no re-renderizar
 * React en cada movimiento. Con reduced-motion el glow queda centrado.
 */
export function GlowBorder({
  children,
  className,
  glowColor = 'mint',
  onPointerMove,
  onPointerLeave,
  style,
  ...props
}: GlowBorderProps) {
  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    onPointerMove?.(event)
    if (prefersReducedMotion()) return

    const target = event.currentTarget
    const rect = target.getBoundingClientRect()
    target.style.setProperty('--mouse-x', `${event.clientX - rect.left}px`)
    target.style.setProperty('--mouse-y', `${event.clientY - rect.top}px`)
  }

  const handlePointerLeave = (event: PointerEvent<HTMLDivElement>) => {
    onPointerLeave?.(event)
    event.currentTarget.style.setProperty('--mouse-x', '50%')
    event.currentTarget.style.setProperty('--mouse-y', '50%')
  }

  const cssVariables = {
    '--glow-color': GLOW_COLORS[glowColor],
    ...style,
  } as CSSProperties

  return (
    <div
      {...props}
      className={cn(
        'group relative h-full overflow-hidden rounded-3xl bg-pure-white/[0.08] p-px',
        className,
      )}
      style={cssVariables}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      data-effect="glow-border"
      data-glow={glowColor}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100"
        style={{
          background:
            'radial-gradient(170px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), var(--glow-color), transparent 70%), radial-gradient(420px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), color-mix(in srgb, var(--glow-color) 60%, transparent), transparent 78%)',
        }}
      />

      <div
        className="relative h-full overflow-hidden rounded-[inherit]"
        style={{
          backgroundColor:
            'color-mix(in oklab, var(--color-petrol-green) 38%, var(--color-obsidian))',
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-within:opacity-100"
          style={{
            background:
              'radial-gradient(360px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), color-mix(in srgb, var(--glow-color) 17%, transparent), transparent 72%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px"
          style={{
            background:
              'linear-gradient(90deg, transparent, color-mix(in srgb, var(--glow-color) 55%, transparent), transparent)',
          }}
        />
        <div className="relative z-10 h-full">{children}</div>
      </div>
    </div>
  )
}
