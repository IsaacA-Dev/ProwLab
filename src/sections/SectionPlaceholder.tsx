import type { PropsWithChildren } from 'react'

interface SectionPlaceholderProps extends PropsWithChildren {
  id: string
  index: number
  label: string
}

/**
 * Cascarón temporal para las secciones de la landing.
 * El contenido real se construirá después de aprobar la arquitectura.
 */
export function SectionPlaceholder({ id, index, label, children }: SectionPlaceholderProps) {
  return (
    <section
      id={id}
      data-section={id}
      aria-labelledby={`${id}-title`}
      className="border-t border-bone-50/10 px-6 py-24 sm:px-10 lg:px-16"
    >
      <div className="mx-auto max-w-7xl">
        <p className="font-mono text-[9px] uppercase tracking-[0.28em] text-fog-400">
          Sección {String(index).padStart(2, '0')} · placeholder
        </p>
        <h2
          id={`${id}-title`}
          className="mt-4 font-display text-4xl font-semibold tracking-tight"
        >
          {label}
        </h2>
        <p className="mt-3 max-w-xl text-sm leading-6 text-bone-200">
          Pendiente de contenido y dirección visual.
        </p>
        {children}
      </div>
    </section>
  )
}
