/**
 * Cliente mínimo de PhyloPic (API v2).
 *
 * Estrategia de producción: local-first. Se curan SVGs vectoriales desde
 * images.phylopic.org, se optimizan y se registran en manifest.ts con su
 * atribución y licencia. La API en vivo queda para exploración y previews.
 *
 * Flujo de descubrimiento (a implementar en la UI, no en este paso):
 * 1. GET /nodes?filter_name=... para encontrar el taxón.
 * 2. Revisar primaryImage o consultar /images/{uuid}.
 * 3. Usar _links.vectorFile.href (nunca rasterFiles ni thumbnailFiles).
 *
 * Nota: primaryImage puede representar un nodo relacionado; hay que validar
 * la especie antes de usar la silueta.
 */

const PHYLOPIC_API_BASE = 'https://api.phylopic.org'
const PHYLOPIC_ACCEPT = 'application/vnd.phylopic.v2+json'

export interface PhyloPicLink {
  href: string
  title?: string
}

export interface PhyloPicFileLink extends PhyloPicLink {
  sizes?: string
  type?: string
}

export interface PhyloPicImageLinks {
  self: PhyloPicLink
  contributor?: PhyloPicLink
  license?: PhyloPicLink
  nodes?: PhyloPicLink[]
  sourceFile?: PhyloPicFileLink
  vectorFile?: PhyloPicFileLink
}

export interface PhyloPicImage {
  uuid: string
  build: number
  attribution: string
  created: string
  modified: string
  _links: PhyloPicImageLinks
}

export interface PhyloPicAttribution {
  text: string
  licenseUrl: string | null
  sourceUrl: string
}

export interface PhyloPicRequestOptions {
  signal?: AbortSignal
}

export class PhyloPicApiError extends Error {
  readonly status: number

  constructor(message: string, status: number) {
    super(message)
    this.name = 'PhyloPicApiError'
    this.status = status
  }
}

export async function fetchPhyloPicImage(
  uuid: string,
  options: PhyloPicRequestOptions = {},
): Promise<PhyloPicImage> {
  const response = await fetch(`${PHYLOPIC_API_BASE}/images/${encodeURIComponent(uuid)}`, {
    headers: { Accept: PHYLOPIC_ACCEPT },
    signal: options.signal,
  })

  if (!response.ok) {
    throw new PhyloPicApiError(
      `No se pudo cargar la imagen de PhyloPic ${uuid} (${response.status}).`,
      response.status,
    )
  }

  return (await response.json()) as PhyloPicImage
}

export function getPhyloPicVectorUrl(image: PhyloPicImage): string {
  const vectorFile = image._links.vectorFile

  if (!vectorFile) {
    throw new Error(`La imagen de PhyloPic ${image.uuid} no tiene vectorFile SVG.`)
  }

  return vectorFile.href
}

export function getPhyloPicAttribution(image: PhyloPicImage): PhyloPicAttribution {
  return {
    text: image.attribution,
    licenseUrl: image._links.license?.href ?? null,
    sourceUrl: `${PHYLOPIC_API_BASE}/images/${image.uuid}`,
  }
}
