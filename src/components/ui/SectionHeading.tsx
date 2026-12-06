import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

export interface SectionHeadingProps {
  id: string
  eyebrow?: string
  title: ReactNode
  description?: ReactNode
  size?: 'default' | 'compact'
  align?: 'left' | 'center'
  className?: string
}

/** Encabezado compartido por las secciones de la landing. */
export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  size = 'default',
  align = 'left',
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'max-w-4xl',
        align === 'center' && 'mx-auto text-center',
        className,
      )}
    >
      {eyebrow ? (
        <div
          className={cn(
            'flex items-center gap-3',
            align === 'center' && 'justify-center',
          )}
        >
          <span aria-hidden="true" className="h-px w-8 bg-neon-mint/55" />
          <p className="font-mono text-[9px] uppercase tracking-[0.26em] text-neon-mint">
            {eyebrow}
          </p>
        </div>
      ) : null}
      <h2
        id={id}
        className={cn(
          'font-display font-semibold tracking-[-0.038em] text-pure-white text-balance',
          size === 'compact'
            ? 'mt-3 text-3xl leading-[1.02] sm:text-4xl'
            : 'mt-4 text-[clamp(2.1rem,4.6vw,4.25rem)] leading-[0.98]',
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            'mt-5 max-w-2xl text-sm leading-6 text-pure-white/55 sm:text-base sm:leading-7',
            align === 'center' && 'mx-auto',
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  )
}
