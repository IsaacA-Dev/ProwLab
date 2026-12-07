import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

export interface SectionHeadingProps {
  id: string
  eyebrow?: string
  title: ReactNode
  description?: ReactNode
  size?: 'default' | 'compact' | 'rail'
  align?: 'left' | 'center'
  className?: string
  titleClassName?: string
  descriptionClassName?: string
}

const TITLE_SIZE: Record<NonNullable<SectionHeadingProps['size']>, string> = {
  default: 'type-display-2',
  compact: 'type-display-3',
  /* FAQ: el rail estrecho necesita display-3 en desktop y 36 px en móvil. */
  rail: 'type-display-3 max-lg:[font-size:var(--text-display-2)] max-lg:[line-height:var(--leading-display-2)] max-lg:[letter-spacing:var(--tracking-display-2)]',
}

/**
 * Encabezado editorial compartido por las secciones de la landing.
 *
 * La API se conserva: `id`, `eyebrow`, `title`, `description`, `size`,
 * `align` y `className`. `titleClassName` y `descriptionClassName` son
 * opcionales para ajustar una sección sin duplicar el componente.
 */
export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  size = 'default',
  align = 'left',
  className,
  titleClassName,
  descriptionClassName,
}: SectionHeadingProps) {
  const centered = align === 'center'

  return (
    <div
      className={cn(
        'max-w-4xl min-w-0',
        centered && 'mx-auto text-center',
        className,
      )}
    >
      {eyebrow ? (
        <div className={cn('flex items-center gap-3', centered && 'justify-center')}>
          <span
            aria-hidden="true"
            className="block h-px w-6 shrink-0 bg-[color:var(--hairline-strong)]"
          />
          <p className="type-label text-ink-secondary">{eyebrow}</p>
        </div>
      ) : null}

      <h2
        id={id}
        className={cn(TITLE_SIZE[size], 'mt-4 text-ink text-balance', titleClassName)}
      >
        {title}
      </h2>

      {description ? (
        <p
          className={cn(
            'type-body measure-desc mt-4 text-ink-secondary sm:mt-6',
            centered && 'mx-auto',
            descriptionClassName,
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  )
}
