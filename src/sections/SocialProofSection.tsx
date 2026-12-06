import { PHYLOPIC_ASSETS, PhyloPicSilhouette } from '../components/animals'
import { Shine } from '../components/effects'
import { SectionHeading } from '../components/ui/SectionHeading'

const METRICS = [
  {
    value: '0 KB',
    label: 'Imágenes rasterizadas',
    detail: 'JPG / PNG / WebP bloqueados por CI.',
  },
  {
    value: '5',
    label: 'Micro-interacciones experimentales',
    detail: 'Listas para probar en el sandbox.',
  },
  {
    value: '60 FPS',
    label: 'Animaciones fluidas',
    detail: 'Física spring y timelines en Anime.js 5.',
  },
  {
    value: '100%',
    label: 'Código puro',
    detail: 'TypeScript, Tailwind 4 y SVG nativo.',
  },
] as const

export function SocialProofSection() {
  return (
    <section
      id="social-proof"
      aria-labelledby="social-proof-title"
      className="scroll-mt-32 md:scroll-mt-24 border-b border-pure-white/10 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionHeading
          id="social-proof-title"
          eyebrow="00 // SOCIAL PROOF"
          title="ESPÉCIMENES VECTORIALES Y MÉTRICAS DEL LABORATORIO"
          size="compact"
          className="max-w-5xl"
        />

        <div className="mt-10 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {METRICS.map((metric, index) => (
            <Shine key={metric.value} className="h-full">
              <div className="flex h-full flex-col p-5">
                <div className="flex items-center justify-between gap-3 font-mono text-[8px] uppercase tracking-[0.16em]">
                  <span className="text-neon-mint">0{index + 1}</span>
                  <span className="text-pure-white/35">métrica</span>
                </div>
                <p className="mt-8 font-display text-4xl font-semibold tracking-[-0.05em] text-pure-white sm:text-5xl">
                  {metric.value}
                </p>
                <p className="mt-3 text-sm font-semibold text-pure-white/85">{metric.label}</p>
                <p className="mt-2 text-xs leading-5 text-pure-white/45">{metric.detail}</p>
              </div>
            </Shine>
          ))}
        </div>

        <div className="mt-14 border-t border-pure-white/10 pt-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[8px] uppercase tracking-[0.2em] text-ultraviolet">
                PhyloPic / trazabilidad
              </p>
              <h3 className="mt-2 font-display text-2xl font-medium tracking-[-0.03em]">
                Cuatro siluetas, cuatro fuentes
              </h3>
            </div>
            <p className="max-w-sm font-mono text-[8px] leading-4 uppercase tracking-[0.12em] text-pure-white/35">
              SVG local optimizado · atribución y licencia visibles
            </p>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {PHYLOPIC_ASSETS.map((asset, index) => (
              <article
                key={asset.slug}
                className="group flex flex-col rounded-2xl border border-pure-white/10 bg-petrol-green/15 p-4 transition-colors duration-300 hover:border-neon-mint/25"
              >
                <div className="flex items-center justify-between gap-2 font-mono text-[8px] uppercase tracking-[0.14em]">
                  <span className="text-neon-mint">
                    PHYLO / {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="text-pure-white/35">SVG</span>
                </div>

                <div className="mt-4">
                  <h3 className="font-display text-lg font-medium tracking-[-0.02em]">
                    {asset.commonName}
                  </h3>
                  <p className="mt-0.5 font-mono text-[9px] text-pure-white/40 italic">
                    {asset.scientificName}
                  </p>
                </div>

                <PhyloPicSilhouette
                  source={{ mode: 'local', asset }}
                  className="mt-2 flex-1"
                  imageClassName="invert opacity-85 transition-all duration-300 group-hover:scale-[1.04] group-hover:opacity-100"
                />
              </article>
            ))}
          </div>

          <p className="mt-4 font-mono text-[8px] uppercase tracking-[0.12em] text-pure-white/30">
            Atribuciones completas bajo cada silueta · PhyloPic API v2
          </p>
        </div>
      </div>
    </section>
  )
}
