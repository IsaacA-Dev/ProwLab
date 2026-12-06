import type { SVGProps } from 'react'

/** Todos los animales comparten proporción para poder intercambiarlos. */
export const ANIMAL_VIEWBOX = '0 0 640 480'

/** Las tres técnicas visuales permitidas para fauna. */
export type AnimalTechnique = 'low-poly' | 'line-art' | 'silhouette'

/**
 * Contrato común para cualquier SVG de animal.
 * `title` lo vuelve accesible; sin `title` se considera decorativo.
 */
export interface AnimalSvgProps extends Omit<SVGProps<SVGSVGElement>, 'title'> {
  title?: string
}

export interface AnimatedAnimalProps extends AnimalSvgProps {
  /** Cambiar este número reinicia la animación asociada. */
  animationKey?: number
}
