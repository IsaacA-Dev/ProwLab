import type { PropsWithChildren } from 'react'

export interface GlowBorderProps extends PropsWithChildren {
  className?: string
}

/**
 * Glow Border · componente reservado.
 *
 * Técnica prevista: borde luminoso con gradiente cónico y seguimiento del
 * puntero. El glow debe ser CSS/SVG y respetar prefers-reduced-motion.
 *
 * No implementado en el paso 01.
 */
export function GlowBorder({ children, className }: GlowBorderProps) {
  return (
    <div className={className} data-effect="glow-border">
      {children}
    </div>
  )
}
