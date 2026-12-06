import { lstat, readdir } from 'node:fs/promises'
import { extname, join, relative } from 'node:path'

const root = process.cwd()
/**
 * `.agents`, `.taste-skill`, `.impeccable` y `.playwright-mcp` son tooling
 * local de diseño y QA (skills, capturas y trazas), nunca forman parte del
 * bundle ni del sitio publicado. El resto del proyecto sigue sujeto a la
 * política cero rásters.
 */
const ignoredDirectories = new Set([
  '.git',
  '.agents',
  '.taste-skill',
  '.impeccable',
  '.playwright-mcp',
  'node_modules',
  'dist',
  'dist-ssr',
])
const rasterExtensions = new Set([
  '.png',
  '.jpg',
  '.jpeg',
  '.webp',
  '.gif',
  '.avif',
  '.bmp',
  '.tif',
  '.tiff',
  '.heic',
  '.ico',
])

/** @type {string[]} */
const offenders = []

/**
 * @param {string} directory
 * @returns {Promise<void>}
 */
async function walk(directory) {
  const entries = await readdir(directory)

  for (const entry of entries) {
    if (ignoredDirectories.has(entry)) continue

    const absolutePath = join(directory, entry)
    const stats = await lstat(absolutePath)

    if (stats.isDirectory()) {
      await walk(absolutePath)
      continue
    }

    if (rasterExtensions.has(extname(entry).toLowerCase())) {
      offenders.push(relative(root, absolutePath))
    }
  }
}

await walk(root)

if (offenders.length > 0) {
  console.error('Zero-raster policy violated. Remove these files or replace them with SVG:')
  for (const offender of offenders) console.error(`  - ${offender}`)
  process.exit(1)
}

console.log('Zero-raster check passed: no raster image assets found.')
