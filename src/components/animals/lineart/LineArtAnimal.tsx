import type { AnimalSvgProps } from '../types'

export interface LineArtAnimalProps extends AnimalSvgProps {
  /** Clave del registro local de trazos. */
  animal: string
}

/**
 * Line-Art · placeholder de render.
 *
 * La implementación recibirá paths continuos preparados para
 * stroke-dashoffset y usará drawLineArt() de Anime.js.
 *
 * No implementado en el paso 01.
 */
export function LineArtAnimal({ animal, title, ...props }: LineArtAnimalProps) {
  return (
    <svg
      viewBox="0 0 512 512"
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      data-animal={animal}
      data-technique="line-art"
      data-lineart="true"
      {...props}
    >
      {title ? <title>{title}</title> : null}
    </svg>
  )
}
