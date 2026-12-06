import type { CSSProperties } from 'react'
import { PHYLOPIC_ASSETS, PhyloPicSilhouette } from '../components/animals'
import { Shine } from '../components/effects'
import { SectionHeading } from '../components/ui/SectionHeading'
import { useInView } from '../hooks/useInView'

const METRICS = [
  {
    value: '0 KB',
    label: 'Rásters en el bundle',
    detail: 'JPG, PNG, WebP y GIF bloqueados por el CI.',
  },
  {
    value: '08',
    label: 'Siluetas anatómicas',
    detail: 'PhyloPic curado y SVG optimizado con SVGO.',
  },
  {
    value: '05',
    label: 'Micro-interacciones',
    detail: 'Liquid, morph, glow, shine y ripple.',
  },
  {
    value: '100%',
    label: 'Código abierto',
    detail: 'React 19, Tailwind 4 y Anime.js 5.',
  },
] as const

const TONES = ['mint', 'ultraviolet', 'chrome'] as const

export function SocialProofSection() {
  const { ref: metricsRef, inView: metricsInView } = useInView<HTMLDivElement>({
    threshold: 0.15,
    rootMargin: '0px 0px -8% 0px',
  })
  const { ref: galleryRef, inView } = useInView<HTMLDivElement>({
    threshold: 0.08,
    rootMargin: '0px 0px -8% 0px',
  })

  return (
    <section
      id="social-proof"
      aria-labelledby="social-proof-title"
      className="scroll-mt-32 border-b border-pure-white/10 py-16 sm:py-20 lg:py-24 md:scroll-mt-24"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            id="social-proof-title"
            eyebrow="00 // SOCIAL PROOF"
            title="Fauna real. Métricas verificables."
            description="Ocho siluetas anatómicas con procedencia abierta y un pipeline que falla si aparece un solo píxel rasterizado."
            size="compact"
            className="max-w-3xl"
          />
          <p className="max-w-xs font-mono text-[8px] uppercase leading-4 tracking-[0.16em] text-pure-white/35">
            PhyloPic API v2
            <br />
            <span className="text-neon-mint/70">vectorFile · SVG local</span>
          </p>
        </div>

        <div
          ref={metricsRef}
          className="mt-10 grid grid-cols-2 gap-3 xl:grid-cols-4"
        >
          {METRICS.map((metric, index) => (
            <div
              key={metric.value}
              className="sc-reveal h-full"
              data-inview={metricsInView || undefined}
              style={{ '--sc-delay': `${index * 64}ms` } as CSSProperties}
            >
              <Shine className="h-full">
                <div className="flex h-full flex-col p-5">
                  <div className="flex items-center justify-between gap-3 font-mono text-[8px] uppercase tracking-[0.16em]">
                    <span className="text-neon-mint">0{index + 1}</span>
                    <span className="inline-flex items-center gap-1.5 text-pure-white/35">
                      <span
                        aria-hidden="true"
                        className="size-1 rounded-full bg-neon-mint/70"
                      />
                      live
                    </span>
                  </div>
                  <p className="mt-9 font-display text-4xl font-semibold tracking-[-0.04em] text-pure-white sm:text-5xl">
                    {metric.value}
                  </p>
                  <p className="mt-3 text-sm font-semibold text-pure-white/85">
                    {metric.label}
                  </p>
                  <p className="mt-2 text-xs leading-5 text-pure-white/45">
                    {metric.detail}
                  </p>
                </div>
              </Shine>
            </div>
          ))}
        </div>

        <div className="mt-16 border-t border-pure-white/10 pt-9">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-ultraviolet">
                PhyloPic / trazabilidad
              </p>
              <h3 className="mt-2 font-display text-2xl font-medium tracking-[-0.03em] sm:text-3xl">
                Ocho siluetas, ocho fuentes.
              </h3>
              <p className="mt-2 font-mono text-[8px] uppercase tracking-[0.14em] text-pure-white/35 sm:hidden">
                Galería táctil · 08 fichas
              </p>
            </div>
            <p className="max-w-md font-mono text-[8px] leading-4 uppercase tracking-[0.12em] text-pure-white/35">
              SVG local optimizado · UUID, autor, licencia y URL de origen visibles en cada
              ficha.
            </p>
          </div>

          <div className="sc-rail-shell relative mt-6 -mx-5 sm:mx-0">
            <div aria-hidden="true" className="sc-rail-edge sc-rail-edge--left" />
            <div aria-hidden="true" className="sc-rail-edge sc-rail-edge--right" />

            <div
              ref={galleryRef}
              role="region"
              aria-label="Galería de especies PhyloPic"
              tabIndex={0}
              className="sc-rail scrollbar-none flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-3 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 xl:grid-cols-4"
            >
              {PHYLOPIC_ASSETS.map((asset, index) => (
                <Shine
                  key={asset.slug}
                  className="h-full min-w-[78%] shrink-0 snap-start bg-petrol-green/10 sm:min-w-0"
                >
                  <article className="group flex h-full flex-col p-4">
                    <div className="flex items-center justify-between gap-2 font-mono text-[8px] uppercase tracking-[0.14em]">
                      <span className="text-neon-mint">
                        PHYLO / {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="text-pure-white/30">SVG</span>
                    </div>

                    <div className="mt-4 flex items-baseline justify-between gap-2">
                      <h4 className="font-display text-lg font-medium tracking-[-0.02em]">
                        {asset.commonName}
                      </h4>
                      <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-pure-white/25">
                        {asset.license.name}
                      </span>
                    </div>
                    <p className="mt-0.5 font-mono text-[9px] text-pure-white/40 italic">
                      {asset.scientificName}
                    </p>

                    <PhyloPicSilhouette
                      asset={asset}
                      alt=""
                      tone={TONES[index % TONES.length]}
                      reveal={inView}
                      revealDelay={index * 42 + (index % 2) * 16}
                      interactive
                      showAttribution
                      className="mt-3 flex-1"
                      stageClassName="aspect-[5/3]"
                    />
                  </article>
                </Shine>
              ))}
            </div>

            <div aria-hidden="true" className="sc-rail-progress mx-5 mt-2 sm:hidden">
              <span className="sc-rail-progress__fill" />
            </div>
          </div>

          <p className="mt-4 font-mono text-[8px] uppercase tracking-[0.12em] text-pure-white/30">
            Licencias CC0 1.0 y CC BY 4.0 · atribución completa bajo cada silueta ·{' '}
            <a
              href="https://www.phylopic.org/"
              target="_blank"
              rel="noreferrer"
              className="text-neon-mint/70 transition-colors hover:text-neon-mint"
            >
              phylopic.org ↗
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}
