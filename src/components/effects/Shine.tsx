import type { PropsWithChildren } from 'react'

export interface ShineProps extends PropsWithChildren {
  className?: string
}

/**
 * Shine · componente reservado.
 *
 * Técnica prevista: barrido especular con gradiente CSS y timeline de Anime.js,
 * disparado por hover o por un loop pausado. Sin imágenes ni texturas raster.
 *
 * No implementado en el paso 01.
 */
export function Shine({ children, className }: ShineProps) {
  return (
    <div className={className} data-effect="shine">
      {children}
    </div>
  )
}
