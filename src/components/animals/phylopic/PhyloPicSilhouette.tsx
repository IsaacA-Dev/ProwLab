import { useEffect, useState } from 'react'
import { cn } from '../../../lib/cn'
import {
  fetchPhyloPicImage,
  getPhyloPicAttribution,
  getPhyloPicVectorUrl,
} from './client'
import { phyloPicAssetUrl } from './manifest'
import type { PhyloPicAsset } from './manifest'

export type PhyloPicSource =
  | { mode: 'local'; asset: PhyloPicAsset }
  | { mode: 'remote'; uuid: string }

export interface PhyloPicSilhouetteProps {
  source: PhyloPicSource
  className?: string
  imageClassName?: string
  alt?: string
  /** Muestra atribución + licencia bajo la silueta. */
  showAttribution?: boolean
}

interface RemoteSilhouette {
  uuid: string
  url: string
  attribution: string
  licenseUrl: string | null
  sourceUrl: string
}

interface RemoteError {
  uuid: string
  message: string
}

function licenseLabel(url: string | null): string {
  if (!url) return 'Licencia PhyloPic'
  if (url.includes('publicdomain/zero')) return 'CC0 1.0'
  if (url.includes('publicdomain/mark')) return 'Public Domain'
  if (url.includes('licenses/by-sa/4.0')) return 'CC BY-SA 4.0'
  if (url.includes('licenses/by-sa/3.0')) return 'CC BY-SA 3.0'
  if (url.includes('licenses/by/4.0')) return 'CC BY 4.0'
  if (url.includes('licenses/by/3.0')) return 'CC BY 3.0'
  return 'Creative Commons'
}

/**
 * Wrapper local-first para siluetas PhyloPic.
 *
 * Local renderiza un SVG optimizado de /public sin sanitización inline.
 * Remoto resuelve el vectorFile de la API y lo muestra como <img>, también SVG.
 */
export function PhyloPicSilhouette({
  source,
  className,
  imageClassName,
  alt,
  showAttribution = true,
}: PhyloPicSilhouetteProps) {
  const remoteUuid = source.mode === 'remote' ? source.uuid : null
  const [remote, setRemote] = useState<RemoteSilhouette | null>(null)
  const [remoteError, setRemoteError] = useState<RemoteError | null>(null)

  useEffect(() => {
    if (!remoteUuid) return

    const controller = new AbortController()

    fetchPhyloPicImage(remoteUuid, { signal: controller.signal })
      .then((image) => {
        const attribution = getPhyloPicAttribution(image)
        setRemote({
          uuid: remoteUuid,
          url: getPhyloPicVectorUrl(image),
          attribution: attribution.text,
          licenseUrl: attribution.licenseUrl,
          sourceUrl: attribution.sourceUrl,
        })
      })
      .catch((cause: unknown) => {
        if (controller.signal.aborted) return
        setRemoteError({
          uuid: remoteUuid,
          message:
            cause instanceof Error ? cause.message : 'No se pudo cargar la silueta.',
        })
      })

    return () => controller.abort()
  }, [remoteUuid])

  if (source.mode === 'remote') {
    const currentRemote = remote?.uuid === remoteUuid ? remote : null
    const currentError = remoteError?.uuid === remoteUuid ? remoteError.message : null

    return (
      <figure className={cn('m-0 flex flex-col', className)}>
        <div className="flex h-44 w-full items-center justify-center overflow-hidden">
          {currentRemote ? (
            <img
              src={currentRemote.url}
              alt={alt ?? 'Silueta de PhyloPic'}
              loading="lazy"
              decoding="async"
              className={cn('h-full w-full object-contain', imageClassName)}
            />
          ) : (
            <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-pure-white/40">
              {currentError ?? 'Cargando silueta…'}
            </p>
          )}
        </div>
        {showAttribution && currentRemote ? (
          <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-2 font-mono text-[8px] uppercase tracking-[0.12em] text-pure-white/40">
            <a
              href={currentRemote.sourceUrl}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-pure-white"
            >
              {currentRemote.attribution}
            </a>
            {currentRemote.licenseUrl ? (
              <a
                href={currentRemote.licenseUrl}
                target="_blank"
                rel="noreferrer"
                className="text-neon-mint transition-colors hover:text-pure-white"
              >
                {licenseLabel(currentRemote.licenseUrl)}
              </a>
            ) : null}
          </figcaption>
        ) : null}
      </figure>
    )
  }

  const asset = source.asset

  return (
    <figure className={cn('m-0 flex flex-col', className)}>
      <div className="flex h-44 w-full items-center justify-center overflow-hidden">
        <img
          src={phyloPicAssetUrl(asset)}
          alt={alt ?? `Silueta de ${asset.commonName} (${asset.scientificName})`}
          loading="lazy"
          decoding="async"
          className={cn('h-full w-full object-contain', imageClassName)}
        />
      </div>
      {showAttribution ? (
        <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-2 font-mono text-[8px] uppercase tracking-[0.12em] text-pure-white/40">
          <a
            href={asset.sourceUrl}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-pure-white"
          >
            {asset.attribution}
          </a>
          <a
            href={asset.license.url}
            target="_blank"
            rel="noreferrer"
            className="text-neon-mint transition-colors hover:text-pure-white"
          >
            {asset.license.name}
          </a>
        </figcaption>
      ) : null}
    </figure>
  )
}
