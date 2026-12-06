import type { PropsWithChildren } from 'react'

export interface LiquidFillProps extends PropsWithChildren {
  className?: string
}

/**
 * Liquid Fill · componente reservado.
 *
 * Técnica prevista: relleno líquido con clipPath / máscara SVG y una ola
 * animada mediante timeline de Anime.js. Progreso controlable por hover,
 * pointer o scroll.
 *
 * No implementado en el paso 01.
 */
export function LiquidFill({ children, className }: LiquidFillProps) {
  return (
    <div className={className} data-effect="liquid-fill">
      {children}
    </div>
  )
}
