import type { AnimalSvgProps } from '../types'
import type { PhyloPicAsset } from './manifest'

export type PhyloPicSource =
  | { mode: 'local'; asset: PhyloPicAsset }
  | { mode: 'remote'; uuid: string }

export interface PhyloPicSilhouetteProps extends AnimalSvgProps {
  source: PhyloPicSource
}

/**
 * PhyloPic Silhouette · loader/wrapper reservado.
 *
 * Estrategia prevista:
 * - Local: importar el SVG optimizado y renderizarlo inline para heredar color.
 * - Remoto: consultar el cliente, renderizar con una ruta segura y mostrar
 *   atribución + licencia junto a la silueta.
 *
 * La inyección de SVG remoto requerirá sanitización antes de usar
 * dangerouslySetInnerHTML; hasta entonces se resolverá con <img src="...svg">.
 *
 * No implementado en el paso 01.
 */
export function PhyloPicSilhouette({ source, title, ...props }: PhyloPicSilhouetteProps) {
  const uuid = source.mode === 'local' ? source.asset.uuid : source.uuid
  const accessibleTitle =
    title ?? (source.mode === 'local' ? source.asset.commonName : undefined)

  return (
    <svg
      viewBox="0 0 512 512"
      role={accessibleTitle ? 'img' : undefined}
      aria-hidden={accessibleTitle ? undefined : true}
      data-phylopic-source={source.mode}
      data-phylopic-uuid={uuid}
      data-technique="silhouette"
      {...props}
    >
      {accessibleTitle ? <title>{accessibleTitle}</title> : null}
    </svg>
  )
}
