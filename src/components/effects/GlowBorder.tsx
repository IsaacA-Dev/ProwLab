import { useEffect, useRef } from 'react'
import type { CSSProperties, HTMLAttributes, PointerEvent } from 'react'
import { prefersReducedMotion } from '../../animations'
import { cn } from '../../lib/cn'

const GLOW_COLORS = {
  mint: 'var(--color-mint)',
  purple: 'var(--color-violet)',
} as const

export type GlowColor = keyof typeof GLOW_COLORS

export interface GlowBorderProps extends HTMLAttributes<HTMLDivElement> {
  glowColor?: GlowColor
}

type Point = { x: number; y: number }

/**
 * Glow Border · regla de 1 px con un aura de 240 px que sigue al cursor.
 *
 * En reposo no hay aura ni rAF: la superficie se reduce a un hairline sobrio.
 * El rAF solo existe mientras el puntero se mueve y se apaga al alcanzar el
 * objetivo. Las variables `--mouse-x` y `--mouse-y` se escriben únicamente en
 * la capa del aura, que es la única que las consume. En táctil o reduced
 * motion no se crea ningún frame.
 */
export function GlowBorder({
  children,
  className,
  glowColor = 'mint',
  onPointerMove,
  onPointerLeave,
  ...props
}: GlowBorderProps) {
  const surfaceRef = useRef<HTMLDivElement>(null)
  const auraRef = useRef<HTMLDivElement>(null)
  const target = useRef<Point>({ x: 0, y: 0 })
  const current = useRef<Point>({ x: 0, y: 0 })
  const frame = useRef(0)

  const write = (point: Point) => {
    const aura = auraRef.current
    if (!aura) return

    // La variable vive solo en la capa que la consume: el resto del contenido
    // no recalcula estilos por el movimiento del puntero.
    aura.style.setProperty('--mouse-x', `${point.x.toFixed(2)}px`)
    aura.style.setProperty('--mouse-y', `${point.y.toFixed(2)}px`)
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

    // El frame se detiene en cuanto la diferencia deja de ser visible.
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
    if (!node || event.pointerType === 'touch' || prefersReducedMotion()) return
    animateTo(centerOf(node))
  }

  const auraStyle = {
    '--glow-color': GLOW_COLORS[glowColor],
    '--mouse-x': '50%',
    '--mouse-y': '50%',
    background:
      'radial-gradient(240px circle at var(--mouse-x) var(--mouse-y), color-mix(in srgb, var(--glow-color) 6%, transparent), transparent 72%)',
  } as CSSProperties

  const ruleStyle = {
    background: `linear-gradient(90deg, transparent, color-mix(in srgb, ${GLOW_COLORS[glowColor]} 55%, transparent), transparent)`,
  } as CSSProperties

  return (
    <div
      {...props}
      ref={surfaceRef}
      className={cn(
        'group relative isolate border-t border-[color:var(--hairline)] transition-[border-color,background-color] duration-200 ease-out-strong',
        'focus-within:[border-color:var(--hairline-strong)]',
        'motion-safe:hover:[border-color:var(--hairline-strong)]',
        className,
      )}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      data-effect="glow-border"
      data-glow={glowColor}
    >
      <span
        aria-hidden="true"
        className="glow-border__rule pointer-events-none absolute inset-x-0 top-0 z-10 h-px opacity-0 transition-opacity duration-200 ease-out-strong motion-safe:group-hover:opacity-100 motion-safe:pointer-fine:group-focus-visible:opacity-100 motion-safe:pointer-fine:group-has-[:focus-visible]:opacity-100"
        style={ruleStyle}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          ref={auraRef}
          className="glow-border__aura absolute inset-0 opacity-0 transition-opacity duration-200 ease-out-strong motion-safe:group-hover:opacity-100 motion-safe:pointer-fine:group-focus-visible:opacity-100 motion-safe:pointer-fine:group-has-[:focus-visible]:opacity-100"
          style={auraStyle}
        />
      </div>

      <div className="relative z-[1]">{children}</div>
    </div>
  )
}
