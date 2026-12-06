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

/** Escenario técnico con etiqueta, retícula y marco de espécimen. */
export function SpecimenStage({
  label,
  meta,
  figure,
  children,
  className,
  stageClassName,
}: {
  label: string
  meta: string
  figure?: string
  children: ReactNode
  className?: string
  stageClassName?: string
}) {
  return (
    <div
      className={cn(
        'group relative overflow-hidden rounded-[1.75rem] border border-pure-white/10 bg-[linear-gradient(155deg,rgba(13,59,46,0.26),rgba(9,11,16,0.55))] p-4 shadow-[0_30px_90px_-60px_rgba(0,220,130,0.45)] sm:p-5',
        className,
      )}
    >
      <div className="flex items-start justify-between gap-4 border-b border-pure-white/10 pb-4">
        <div className="min-w-0">
          <p className="truncate font-mono text-[8px] uppercase tracking-[0.16em] text-neon-mint">
            {label}
          </p>
          <p className="mt-1 font-mono text-[8px] uppercase tracking-[0.14em] text-pure-white/35">
            {meta}
          </p>
        </div>
        <span className="shrink-0 rounded-full border border-pure-white/10 px-2 py-1 font-mono text-[8px] uppercase tracking-[0.16em] text-pure-white/35">
          {figure ?? 'SVG / local'}
        </span>
      </div>

      <div
        className={cn(
          'relative mt-4 flex min-h-72 items-center justify-center overflow-hidden rounded-2xl border border-pure-white/10 bg-obsidian/50 p-4',
          stageClassName,
        )}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 48%, rgba(0, 220, 130, 0.09), transparent 64%)',
          }}
        />

        <svg
          aria-hidden="true"
          viewBox="0 0 400 300"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full text-pure-white/[0.045]"
          fill="none"
        >
          <path d="M0 75h400M0 150h400M0 225h400M100 0v300M200 0v300M300 0v300" stroke="currentColor" strokeWidth="1" />
          <circle cx="200" cy="150" r="118" stroke="currentColor" strokeWidth="1" strokeDasharray="2 7" />
          <circle cx="200" cy="150" r="72" stroke="currentColor" strokeWidth="1" />
          <path d="M200 20v18M200 262v18M70 150h18M312 150h18" stroke="currentColor" strokeWidth="1" />
        </svg>

        <span aria-hidden="true" className="pointer-events-none absolute top-3 left-3 font-mono text-[8px] text-pure-white/25">
          +
        </span>
        <span aria-hidden="true" className="pointer-events-none absolute right-3 bottom-3 font-mono text-[8px] text-pure-white/25">
          +
        </span>

        <div className="relative w-full">{children}</div>
      </div>

      <div className="mt-3 flex items-center justify-between gap-3 font-mono text-[8px] uppercase tracking-[0.16em] text-pure-white/25">
        <span>PhyloPic · vector SVG</span>
        <span className="text-neon-mint/50">0% raster</span>
      </div>
    </div>
  )
}
