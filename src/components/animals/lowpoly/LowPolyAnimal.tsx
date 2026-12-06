import type { AnimalSvgProps } from '../types'

export interface LowPolyAnimalProps extends AnimalSvgProps {
  /** Clave del registro local de geometrías, nunca una URL raster. */
  animal: string
}

/**
 * Low-Poly · placeholder de render.
 *
 * La implementación recibirá polígonos desde un registro de datos y los
 * animará con staggerPolygons(). El viewBox se ajustará por espécimen.
 *
 * No implementado en el paso 01.
 */
export function LowPolyAnimal({ animal, title, ...props }: LowPolyAnimalProps) {
  return (
    <svg
      viewBox="0 0 512 512"
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      data-animal={animal}
      data-technique="low-poly"
      {...props}
    >
      {title ? <title>{title}</title> : null}
    </svg>
  )
}
