import type { PropsWithChildren } from 'react'

export interface MorphToLoaderProps extends PropsWithChildren {
  className?: string
  /** Reservado para orquestar morph SVG → loader. */
  loading?: boolean
}

/**
 * Morph to Loader · componente reservado.
 *
 * Técnica prevista: morph entre dos paths SVG con svg.morphTo() de Anime.js,
 * seguido de un loader de trazo continuo. Requiere conservar la misma cantidad
 * de puntos en ambos paths o normalizarlos.
 *
 * No implementado en el paso 01.
 */
export function MorphToLoader({ children, className, loading = false }: MorphToLoaderProps) {
  return (
    <div
      className={className}
      data-effect="morph-to-loader"
      data-loading={loading}
      aria-busy={loading || undefined}
    >
      {children}
    </div>
  )
}
