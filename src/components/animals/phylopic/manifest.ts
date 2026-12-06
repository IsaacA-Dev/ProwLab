/**
 * Registro de siluetas PhyloPic curadas localmente.
 *
 * Cada asset proviene de _links.vectorFile (SVG), vive en public/phylopic y
 * conserva la atribución, licencia y URL de origen del contribuidor original.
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

const CC0: PhyloPicLicense = {
  name: 'CC0 1.0',
  url: 'https://creativecommons.org/publicdomain/zero/1.0/',
}

const CC_BY_4: PhyloPicLicense = {
  name: 'CC BY 4.0',
  url: 'https://creativecommons.org/licenses/by/4.0/',
}

export const PHYLOPIC_ASSETS = [
  {
    slug: 'chelonia-mydas',
    uuid: '50e1a03c-3ea4-4a22-9a9e-5949a099769d',
    commonName: 'Tortuga verde',
    scientificName: 'Chelonia mydas',
    file: 'phylopic/chelonia-mydas.svg',
    attribution: 'Edwin Price',
    license: CC_BY_4,
    sourceUrl:
      'https://www.phylopic.org/images/50e1a03c-3ea4-4a22-9a9e-5949a099769d',
  },
  {
    slug: 'gekko-gecko',
    uuid: '264fa655-afd7-451c-8f27-e0a9557376e6',
    commonName: 'Gecko tokay',
    scientificName: 'Gekko gecko',
    file: 'phylopic/gekko-gecko.svg',
    attribution: 'Birgit Szabo',
    license: CC0,
    sourceUrl:
      'https://www.phylopic.org/images/264fa655-afd7-451c-8f27-e0a9557376e6',
  },
  {
    slug: 'iguana-iguana',
    uuid: '99e98767-3788-41a8-80ac-2394a7e51315',
    commonName: 'Iguana verde',
    scientificName: 'Iguana iguana',
    file: 'phylopic/iguana-iguana.svg',
    attribution: 'Amy Beauvois',
    license: CC0,
    sourceUrl:
      'https://www.phylopic.org/images/99e98767-3788-41a8-80ac-2394a7e51315',
  },
  {
    slug: 'crocodylus-acutus',
    uuid: '8d283cfb-e10e-4263-883c-06a9e289df2f',
    commonName: 'Cocodrilo americano',
    scientificName: 'Crocodylus acutus',
    file: 'phylopic/crocodylus-acutus.svg',
    attribution: 'Beth Reinke',
    license: CC0,
    sourceUrl:
      'https://www.phylopic.org/images/8d283cfb-e10e-4263-883c-06a9e289df2f',
  },
] as const satisfies readonly PhyloPicAsset[]

export function getPhyloPicAsset(slug: string): PhyloPicAsset | undefined {
  return PHYLOPIC_ASSETS.find((asset) => asset.slug === slug)
}

export function phyloPicAssetUrl(asset: PhyloPicAsset): string {
  return `${import.meta.env.BASE_URL}${asset.file.replace(/^\/+/, '')}`
}
