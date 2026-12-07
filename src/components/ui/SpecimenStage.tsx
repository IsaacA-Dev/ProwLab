import type { CSSProperties, ReactNode } from 'react'
import { cn } from '../../lib/cn'

export type SpecimenStageVariant = 'open' | 'field'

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
        'flex w-full items-center justify-center border-t border-pure-white/[0.09] bg-surface/35',
        fill ? 'h-full' : 'min-h-72',
        className,
      )}
    >
      <p className="px-4 text-center font-mono text-[11px] uppercase tracking-[0.14em] text-ink-meta-text">
        {label}
      </p>
    </div>
  )
}

export interface SpecimenStageProps {
  label: string
  meta: string
  /** Ficha original del espécimen en PhyloPic. */
  sourceUrl?: string
  /** Texto legal de la licencia (CC0 / CC BY). */
  licenseUrl?: string
  figure?: string
  children: ReactNode
  className?: string
  stageClassName?: string
  /**
   * `open` deja la silueta directamente sobre obsidiana (Hero).
   * `field` abre el campo petróleo de museo (Problem, Benefits, HowItWorks, FAQ).
   */
  variant?: SpecimenStageVariant
}

const PROVENANCE_LINK_CLASS =
  'inline-flex min-h-11 shrink-0 items-center gap-1 font-mono text-[11px] leading-4 tracking-[0.08em] whitespace-nowrap text-ink-meta-text underline decoration-[var(--hairline)] decoration-1 underline-offset-4 transition-colors duration-150 ease-out-strong hover:text-ink hover:decoration-[var(--hairline-strong)] focus-visible:text-ink focus-visible:decoration-[var(--hairline-strong)] sm:text-xs'

const FIELD_BACKGROUND: CSSProperties = {
  backgroundImage:
    'linear-gradient(180deg, #0b1f1d 0%, #090b10 100%)',
}

/**
 * Lámina museográfica de espécimen.
 *
 * Anatomía: regla superior de 1 px al 22 %, etiqueta mono + figura, campo
 * petróleo opcional y contenido. Sin tarjeta, sin radio, sin sombra y sin
 * retícula de radar: el ornamento es el espacio y la propia silueta.
 */
export function SpecimenStage({
  label,
  meta,
  sourceUrl,
  licenseUrl,
  figure,
  children,
  className,
  stageClassName,
  variant = 'field',
}: SpecimenStageProps) {
  return (
    <div
      className={cn('specimen-stage group relative flex w-full min-w-0 flex-col', className)}
      data-specimen-stage={variant}
    >
      <div className="flex items-start justify-between gap-4 border-t border-pure-white/[0.22] pt-3">
        <div className="min-w-0">
          <p className="font-mono text-[11px] leading-4 uppercase tracking-[0.14em] text-ink-secondary sm:text-xs">
            {label}
          </p>
          <div className="mt-1 flex min-w-0 flex-wrap items-center gap-x-4 gap-y-1">
            <p className="min-w-0 break-words font-mono text-[11px] leading-4 tracking-[0.04em] text-ink-meta-text sm:text-xs">
              {meta}
            </p>
            {sourceUrl || licenseUrl ? (
              <span className="flex min-w-0 flex-wrap items-center gap-x-4">
                {sourceUrl ? (
                  <a
                    href={sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                    className={PROVENANCE_LINK_CLASS}
                  >
                    Origen
                    <span aria-hidden="true">↗</span>
                  </a>
                ) : null}
                {licenseUrl ? (
                  <a
                    href={licenseUrl}
                    target="_blank"
                    rel="noreferrer"
                    className={PROVENANCE_LINK_CLASS}
                  >
                    Licencia
                    <span aria-hidden="true">↗</span>
                  </a>
                ) : null}
              </span>
            ) : null}
          </div>
        </div>
        <span className="tnum shrink-0 font-mono text-[11px] leading-4 uppercase tracking-[0.14em] text-ink-meta-text sm:text-xs">
          {figure ?? 'SVG / LOCAL'}
        </span>
      </div>

      <div
        className={cn(
          'relative mt-4 min-w-0',
          variant === 'field' && 'p-4 sm:p-6',
        )}
        style={variant === 'field' ? FIELD_BACKGROUND : undefined}
      >
        <div className={cn('relative min-w-0', stageClassName)}>
          {children}
        </div>
      </div>
    </div>
  )
}
