import type { CSSProperties } from 'react'
import { PHYLOPIC_ASSETS, PhyloPicSilhouette } from '../components/animals'
import { Shine } from '../components/effects'
import { SectionHeading } from '../components/ui/SectionHeading'
import { useInView } from '../hooks/useInView'
import { cn } from '../lib/cn'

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

const LEDGER_COLUMNS = [
  'lg:col-span-1',
  'lg:col-span-1',
  'lg:col-span-4',
  'lg:col-span-2',
  'lg:col-span-2',
  'lg:col-span-2',
] as const

export function SocialProofSection() {
  const { ref: metricsRef, inView: metricsInView } = useInView<HTMLDListElement>({
    threshold: 0.15,
    rootMargin: '0px 0px -8% 0px',
  })
  const { ref: ledgerRef, inView: ledgerInView } = useInView<HTMLOListElement>({
    threshold: 0.08,
    rootMargin: '0px 0px -8% 0px',
  })

  return (
    <section
      id="social-proof"
      aria-labelledby="social-proof-title"
      className="rule-bottom scroll-mt-28 py-16 lg:py-24 xl:py-32 md:scroll-mt-24"
    >
      <div className="container-page">
        <div className="split-7-5 items-end">
          <SectionHeading
            id="social-proof-title"
            eyebrow="00 / Procedencia"
            title="Fauna real. Ocho fuentes verificables."
            description="Ocho siluetas anatómicas con procedencia abierta. El build falla si aparece un solo píxel rasterizado."
          />
          <p className="type-meta text-ink-meta-text lg:pb-2 lg:text-right">
            PhyloPic API v2
            <br />
            vectorFile / SVGO
          </p>
        </div>

        <dl
          ref={metricsRef}
          className="rule-top-strong rule-bottom mt-8 grid grid-cols-2 lg:mt-16 lg:grid-cols-4"
        >
          {METRICS.map((metric, index) => (
            <div
              key={metric.label}
              className={cn(
                'sc-reveal flex flex-col border-[color:var(--hairline)] px-4 py-6 lg:px-6 lg:py-8',
                index % 2 === 1 && 'border-l',
                index >= 2 && 'border-t lg:border-t-0',
                index > 0 && 'lg:border-l',
              )}
              data-inview={metricsInView || undefined}
              style={{ '--sc-delay': `${index * 48}ms` } as CSSProperties}
            >
              <dt className="type-label order-2 mt-3 text-ink-secondary">
                {metric.label}
              </dt>
              <dd className="type-metric tnum order-1 text-ink">{metric.value}</dd>
              <dd className="type-small measure-note order-3 mt-3 text-ink-meta-text">
                {metric.detail}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-16 lg:mt-24">
          <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
            <h3 className="type-display-3 text-ink">Índice de especies</h3>
            <p className="type-meta measure-desc text-ink-meta-text lg:text-right">
              UUID, autor, licencia y origen en cada fila.
            </p>
          </div>

          <p className="type-label mt-4 text-ink-meta-text lg:hidden">
            Desliza · 08 fichas
          </p>

          <div className="sc-rail-shell relative mt-6">
            <ol
              ref={ledgerRef}
              role="region"
              aria-label="Índice de especies PhyloPic"
              tabIndex={0}
              className="sc-rail scrollbar-none -mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-4 sm:mx-0 lg:mx-0 lg:block lg:snap-none lg:overflow-visible lg:px-0 lg:pb-0"
            >
              {PHYLOPIC_ASSETS.map((asset, index) => (
                <li
                  key={asset.slug}
                  className={cn(
                    'sc-reveal w-[78%] shrink-0 basis-[78%] snap-start border-t border-t-[color:var(--hairline-strong)]',
                    'lg:w-full lg:basis-auto lg:border-t-[color:var(--hairline)]',
                    index === 0 && 'lg:border-t-[color:var(--hairline-strong)]',
                    index === PHYLOPIC_ASSETS.length - 1 &&
                      'lg:border-b lg:border-b-[color:var(--hairline)]',
                  )}
                  data-inview={ledgerInView || undefined}
                  style={{ '--sc-delay': `${index * 32}ms` } as CSSProperties}
                >
                  <Shine className="block h-full">
                    <div className="flex h-full flex-col gap-3 pb-4 lg:grid lg:min-h-[4.5rem] lg:grid-cols-12 lg:items-center lg:gap-x-6 lg:gap-y-0 lg:py-2">
                      <span
                        className={cn(
                          'type-meta shrink-0 text-ink-meta-text',
                          LEDGER_COLUMNS[0],
                        )}
                      >
                        {String(index + 1).padStart(2, '0')}
                      </span>

                      <PhyloPicSilhouette
                        asset={asset}
                        alt=""
                        tone="chrome"
                        reveal={ledgerInView}
                        interactive
                        className={cn('w-full', LEDGER_COLUMNS[1], 'lg:w-10')}
                        stageClassName="aspect-[5/3] w-full lg:aspect-[5/4] lg:w-10"
                      />

                      <div className={cn('min-w-0', LEDGER_COLUMNS[2])}>
                        <p className="scientific-name">{asset.scientificName}</p>
                        <p className="type-title-2 mt-1 text-ink">{asset.commonName}</p>
                      </div>

                      <p
                        className={cn(
                          'type-meta text-ink-meta-text',
                          LEDGER_COLUMNS[3],
                        )}
                      >
                        {asset.attribution}
                      </p>

                      <a
                        href={asset.license.url}
                        target="_blank"
                        rel="noreferrer"
                        className={cn(
                          'type-meta inline-flex min-h-11 items-center text-ink-secondary underline decoration-[color:var(--hairline-strong)] underline-offset-4 transition-colors duration-200 hover:text-ink hover:decoration-ink',
                          LEDGER_COLUMNS[4],
                        )}
                      >
                        {asset.license.name}
                      </a>

                      <a
                        href={asset.sourceUrl}
                        target="_blank"
                        rel="noreferrer"
                        className={cn(
                          'type-meta inline-flex min-h-11 items-center gap-2 text-ink-secondary transition-colors duration-200 hover:text-ink',
                          LEDGER_COLUMNS[5],
                        )}
                      >
                        PhyloPic
                        <span aria-hidden="true">↗</span>
                      </a>
                    </div>
                  </Shine>
                </li>
              ))}
            </ol>

            <div
              aria-hidden="true"
              className="sc-rail-progress mt-2 lg:hidden"
            >
              <span
                className="sc-rail-progress__fill"
                style={{ background: 'var(--color-mint)' }}
              />
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[color:var(--hairline)] pt-4">
            <p className="type-meta text-ink-meta-text">
              CC0 1.0 y CC BY 4.0 · atribución y origen en cada ficha
            </p>
            <a
              href="https://www.phylopic.org/"
              target="_blank"
              rel="noreferrer"
              className="type-meta inline-flex min-h-11 items-center gap-2 text-ink-secondary transition-colors duration-200 hover:text-ink"
            >
              phylopic.org
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
