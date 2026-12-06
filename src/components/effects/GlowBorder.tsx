import { useEffect, useRef } from 'react'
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

type Point = { x: number; y: number }

/**
 * Glow Border · tarjeta con borde y aura que siguen el cursor.
 *
 * Las coordenadas se interpolan en un rAF y se escriben como CSS custom
 * properties, sin re-renderizar React. En táctil y reduced motion el glow
 * queda centrado y visible, de modo que la tarjeta nunca se vea apagada.
 */
export function GlowBorder({
  children,
  className,
  glowColor = 'mint',
  onPointerMove,
  onPointerLeave,
  onPointerDown,
  onPointerUp,
  style,
  ...props
}: GlowBorderProps) {
  const surfaceRef = useRef<HTMLDivElement>(null)
  const edgeRef = useRef<HTMLDivElement>(null)
  const auraRef = useRef<HTMLDivElement>(null)
  const target = useRef<Point>({ x: 0, y: 0 })
  const current = useRef<Point>({ x: 0, y: 0 })
  const frame = useRef(0)

  const write = (point: Point) => {
    const x = `${point.x.toFixed(2)}px`
    const y = `${point.y.toFixed(2)}px`

    // Las variables viven en las dos capas que las consumen, no en el
    // contenedor: así el rAF no recalcula estilos de todo el contenido.
    for (const node of [edgeRef.current, auraRef.current]) {
      if (!node) continue
      node.style.setProperty('--mouse-x', x)
      node.style.setProperty('--mouse-y', y)
    }
  }

  const stop = () => {
    if (frame.current) {
      window.cancelAnimationFrame(frame.current)
      frame.current = 0
    }
  }

  const tick = () => {
    const dx = target.current.x - current.current.x
    const dy = target.current.y - current.current.y
    current.current = {
      x: current.current.x + dx * 0.2,
      y: current.current.y + dy * 0.2,
    }
    write(current.current)

    if (Math.abs(dx) > 0.35 || Math.abs(dy) > 0.35) {
      frame.current = window.requestAnimationFrame(tick)
    } else {
      current.current = { ...target.current }
      write(current.current)
      frame.current = 0
    }
  }

  const animateTo = (point: Point) => {
    target.current = point
    if (!frame.current) frame.current = window.requestAnimationFrame(tick)
  }

  const pointFromEvent = (event: PointerEvent<HTMLDivElement>): Point => {
    const rect = event.currentTarget.getBoundingClientRect()
    return {
      x: Math.min(Math.max(event.clientX - rect.left, 0), rect.width),
      y: Math.min(Math.max(event.clientY - rect.top, 0), rect.height),
    }
  }

  const centerOf = (node: HTMLElement): Point => ({
    x: node.clientWidth / 2,
    y: node.clientHeight / 2,
  })

  useEffect(() => {
    const node = surfaceRef.current
    if (!node) return

    const center = centerOf(node)
    current.current = center
    target.current = center
    write(center)

    return () => stop()
  }, [])

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    onPointerMove?.(event)
    if (event.pointerType === 'touch' || prefersReducedMotion()) return
    animateTo(pointFromEvent(event))
  }

  const handlePointerLeave = (event: PointerEvent<HTMLDivElement>) => {
    onPointerLeave?.(event)
    const node = surfaceRef.current
    if (!node || prefersReducedMotion()) return
    animateTo(centerOf(node))
  }

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    onPointerDown?.(event)
    if (prefersReducedMotion()) return
    animateTo(pointFromEvent(event))
  }

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    onPointerUp?.(event)
    if (event.pointerType !== 'touch' || prefersReducedMotion()) return
    const node = surfaceRef.current
    if (!node) return
    animateTo(centerOf(node))
  }

  const cssVariables = {
    '--glow-color': GLOW_COLORS[glowColor],
    '--mouse-x': '50%',
    '--mouse-y': '50%',
    ...style,
  } as CSSProperties

  return (
    <div
      {...props}
      ref={surfaceRef}
      className={cn(
        'glow-border group relative h-full overflow-hidden rounded-3xl bg-pure-white/[0.08] p-px transition-[translate,scale] duration-200 ease-out-strong hover:-translate-y-0.5 focus-visible:-translate-y-0.5 has-[:focus-visible]:-translate-y-0.5',
        className,
      )}
      style={cssVariables}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      data-effect="glow-border"
      data-glow={glowColor}
    >
      <div
        ref={edgeRef}
        aria-hidden="true"
        className="glow-border__edge pointer-events-none absolute inset-0 rounded-[inherit]"
      />

      <div
        className="relative h-full overflow-hidden rounded-[inherit]"
        style={{
          backgroundColor:
            'color-mix(in oklab, var(--color-petrol-green) 34%, var(--color-obsidian))',
        }}
      >
        <div
          ref={auraRef}
          aria-hidden="true"
          className="glow-border__aura pointer-events-none absolute inset-0"
        />
        <div
          aria-hidden="true"
          className="glow-border__hairline pointer-events-none absolute inset-x-0 top-0 h-px"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-8 bottom-0 h-px bg-gradient-to-r from-transparent via-pure-white/10 to-transparent"
        />
        <div className="relative z-10 h-full">{children}</div>
      </div>
    </div>
  )
}
