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
        <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-neon-mint">
          {eyebrow}
        </p>
      ) : null}
      <h2
        id={id}
        className={cn(
          'font-display font-semibold tracking-[-0.05em] text-pure-white text-balance',
          size === 'compact'
            ? 'mt-3 text-3xl leading-[1.03] sm:text-4xl'
            : 'mt-4 text-4xl leading-[1.01] sm:text-5xl lg:text-6xl',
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
