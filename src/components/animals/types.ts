import type { SVGProps } from 'react'

/** Las tres técnicas visuales permitidas para fauna. */
export type AnimalTechnique = 'low-poly' | 'line-art' | 'silhouette'

/**
 * Contrato común para cualquier SVG de animal.
 * `title` lo vuelve accesible; sin `title` se considera decorativo.
 */
export interface AnimalSvgProps extends Omit<SVGProps<SVGSVGElement>, 'title'> {
  title?: string
}
