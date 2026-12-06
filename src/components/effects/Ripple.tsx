import type { PropsWithChildren } from 'react'

export interface RippleProps extends PropsWithChildren {
  className?: string
}

/**
 * Ripple · componente reservado.
 *
 * Técnica prevista: capa de ondas concéntricas SVG activada por pointer, con
 * cleanup de animaciones para interacciones rápidas. La API final decidirá si
 * el wrapper es un botón o una capa decorativa.
 *
 * No implementado en el paso 01.
 */
export function Ripple({ children, className }: RippleProps) {
  return (
    <div className={className} data-effect="ripple">
      {children}
    </div>
  )
}
