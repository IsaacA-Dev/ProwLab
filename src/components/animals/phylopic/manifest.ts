/**
 * Registro de siluetas PhyloPic curadas localmente.
 *
 * Cada asset debe:
 * - Provenir de _links.vectorFile (SVG), nunca de rasterFiles/thumbnails.
 * - Vivir en public/phylopic/<slug>.svg y estar optimizado con SVGO.
 * - Conservar atribución, licencia y URL de origen.
 *
 * Los SVGs de PhyloPic suelen ser rellenos negros generados con potrace; no
 * son Line-Art y no se deben prometer trazos animados sobre ellos.
 */

export interface PhyloPicLicense {
  name: string
  url: string
}

export interface PhyloPicAsset {
  slug: string
  uuid: string
  commonName: string
  scientificName: string
  /** Ruta relativa a /public, por ejemplo: 'phylopic/canis-lupus.svg'. */
  file: string
  attribution: string
  license: PhyloPicLicense
  sourceUrl: string
}

/**
 * Vacío a propósito: la curaduría de especies entra en el siguiente paso.
 * Añadir entradas solo con assets locales verificados.
 */
export const PHYLOPIC_ASSETS: readonly PhyloPicAsset[] = []

export function getPhyloPicAsset(slug: string): PhyloPicAsset | undefined {
  return PHYLOPIC_ASSETS.find((asset) => asset.slug === slug)
}

export function phyloPicAssetUrl(asset: PhyloPicAsset): string {
  return `${import.meta.env.BASE_URL}${asset.file.replace(/^\/+/, '')}`
}
