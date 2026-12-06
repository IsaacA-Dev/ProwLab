/**
 * Registro de siluetas PhyloPic curadas localmente.
 *
 * Cada asset proviene de _links.vectorFile (SVG), vive en public/phylopic y
 * conserva la atribución, licencia y URL de origen del contribuidor original.
 * No hay fallback raster: si un SVG falta, el build debe fallar en revisión.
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
    slug: 'vipera-berus',
    uuid: 'a1cd1814-e0b4-409c-af18-8cb2f841569c',
    commonName: 'Víbora europea',
    scientificName: 'Vipera berus',
    file: 'phylopic/vipera-berus.svg',
    attribution: 'Beth Reinke',
    license: CC0,
    sourceUrl:
      'https://www.phylopic.org/images/a1cd1814-e0b4-409c-af18-8cb2f841569c',
  },
  {
    slug: 'chamaeleo-chamaeleon',
    uuid: '5346cae2-1543-4aeb-9ef0-7d67005749c3',
    commonName: 'Camaleón común',
    scientificName: 'Chamaeleo chamaeleon',
    file: 'phylopic/chamaeleo-chamaeleon.svg',
    attribution: 'Alex Slavenko',
    license: CC0,
    sourceUrl:
      'https://www.phylopic.org/images/5346cae2-1543-4aeb-9ef0-7d67005749c3',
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
    slug: 'testudo-hermanni',
    uuid: '5170633b-b867-4c98-acc0-fbb823fc0aaa',
    commonName: 'Tortuga de Hermann',
    scientificName: 'Testudo hermanni',
    file: 'phylopic/testudo-hermanni.svg',
    attribution: 'Carola Mauel',
    license: CC0,
    sourceUrl:
      'https://www.phylopic.org/images/5170633b-b867-4c98-acc0-fbb823fc0aaa',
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
  {
    slug: 'varanus-komodoensis',
    uuid: 'ce6a78bc-3ef1-4d60-ab40-113eb84c7802',
    commonName: 'Dragón de Komodo',
    scientificName: 'Varanus komodoensis',
    file: 'phylopic/varanus-komodoensis.svg',
    attribution: 'Steven Traver',
    license: CC0,
    sourceUrl:
      'https://www.phylopic.org/images/ce6a78bc-3ef1-4d60-ab40-113eb84c7802',
  },
] as const satisfies readonly PhyloPicAsset[]

export function getPhyloPicAsset(slug: string): PhyloPicAsset | undefined {
  return PHYLOPIC_ASSETS.find((asset) => asset.slug === slug)
}

export function phyloPicAssetUrl(asset: PhyloPicAsset): string {
  return `${import.meta.env.BASE_URL}${asset.file.replace(/^\/+/, '')}`
}
