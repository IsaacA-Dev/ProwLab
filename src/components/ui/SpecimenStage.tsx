import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

export function SpecimenPlaceholder({
  label = 'Esperando intersección…',
  className,
  fill = false,
}: {
  label?: string
  className?: string
  fill?: boolean
}) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'relative flex w-full items-center justify-center overflow-hidden rounded-2xl border border-dashed border-pure-white/10 bg-obsidian/35',
        fill ? 'h-full' : 'min-h-72',
        className,
      )}
    >
      <svg
        viewBox="0 0 200 200"
        className="absolute size-44 text-neon-mint/20"
        fill="none"
      >
        <circle cx="100" cy="100" r="58" stroke="currentColor" strokeWidth="1" />
        <circle cx="100" cy="100" r="32" stroke="currentColor" strokeWidth="1" />
        <path d="M100 12v176M12 100h176" stroke="currentColor" strokeWidth="1" />
        <circle cx="100" cy="100" r="3" fill="currentColor" className="motion-safe:animate-pulse" />
      </svg>
      <p className="absolute bottom-4 left-4 font-mono text-[8px] uppercase tracking-[0.16em] text-pure-white/35">
        {label}
      </p>
    </div>
  )
}

/** Escenario técnico con etiqueta y retícula de espécimen. */
export function SpecimenStage({
  label,
  meta,
  children,
  className,
}: {
  label: string
  meta: string
  children: ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-3xl border border-pure-white/10 bg-petrol-green/15 p-4 sm:p-5',
        className,
      )}
    >
      <div className="flex items-center justify-between gap-3 border-b border-pure-white/10 pb-4 font-mono text-[8px] uppercase tracking-[0.16em]">
        <span className="text-neon-mint">{label}</span>
        <span className="text-pure-white/35">{meta}</span>
      </div>
      <div className="relative mt-4 flex min-h-72 items-center justify-center overflow-hidden rounded-2xl border border-pure-white/10 bg-obsidian/50 p-4">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 48%, rgba(0, 220, 130, 0.08), transparent 66%)',
          }}
        />
        <div className="relative w-full">{children}</div>
      </div>
    </div>
  )
}
