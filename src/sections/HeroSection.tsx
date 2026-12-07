import { useState } from 'react'
import { PHYLOPIC_ASSETS, PhyloPicSilhouette } from '../components/animals'
import { LiquidFill } from '../components/effects'
import { useInView } from '../hooks/useInView'
import { scrollToSection } from '../lib/scrollToSection'

const REPO_URL = 'https://github.com/IsaacA-Dev/ProwLab'
const TURTLE = PHYLOPIC_ASSETS[0]

const METRICS = [
  { value: '08', label: 'Siluetas' },
  { value: '05', label: 'Efectos' },
  { value: '00', label: 'Rásters' },
] as const

export function HeroSection() {
  const [artKey, setArtKey] = useState(0)
  const { ref: artRef, inView } = useInView<HTMLDivElement>()

  const explore = () => scrollToSection('social-proof')

  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="relative overflow-x-clip border-b border-[var(--hairline)] pt-36 pb-16 lg:pt-44 lg:pb-28"
    >
      <div className="container-page">
        {/* Rail de publicación: no es un badge, es la cabecera de la edición. */}
        <div className="rule-bottom type-meta flex flex-col gap-1 pb-4 text-ink-secondary sm:flex-row sm:items-baseline sm:justify-between">
          <p>ProwLab / Laboratorio editorial</p>
          <p>Edición 005 / 2026</p>
        </div>

        <div className="split-7-5 mt-8 gap-y-12 lg:mt-16 lg:items-end">
          <div className="sc-hero-copy min-w-0">
            <h1 id="hero-title" className="type-display-1 text-ink">
              Código con{' '}
              <span className="block">
                sangre
                <br className="sm:hidden" /> fría.
              </span>
            </h1>

            <p className="type-display-3 mt-4 text-ink lg:mt-6">
              Diseño con instinto.
            </p>

            <p className="type-lead measure-lead mt-6 text-ink-secondary">
              Ocho siluetas anatómicas de PhyloPic, cinco micro-interacciones de
              Anime.js 5 y cero rásters. Un laboratorio editorial donde la fauna
              real se mueve sobre una retícula impresa.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center lg:mt-12">
              <LiquidFill
                onClick={explore}
                className="w-full sm:w-auto sm:min-w-60"
              >
                Explorar el catálogo
              </LiquidFill>

              <a
                href={REPO_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center gap-2 self-start font-mono text-xs text-ink-secondary underline decoration-[var(--hairline-strong)] decoration-1 underline-offset-4 transition-colors duration-150 ease-out-strong hover:text-ink sm:self-auto"
              >
                Ver el código
                <span aria-hidden="true">↗</span>
              </a>
            </div>

            <dl className="rule-top catalog-divide mt-12 grid grid-cols-[repeat(3,minmax(0,1fr))] pt-6 lg:mt-16">
              {METRICS.map((metric) => (
                <div
                  key={metric.label}
                  className="flex flex-col-reverse gap-2 px-4 first:pl-0 last:pr-0"
                >
                  <dt className="type-label text-ink-meta-text">{metric.label}</dt>
                  <dd className="type-metric tnum text-ink">{metric.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Lámina abierta: sin campo, sin tarjeta, sin HUD. */}
          <div className="sc-hero-art relative min-w-0 lg:ml-auto lg:w-[calc(82%_+_var(--gutter))] lg:mr-[calc(var(--gutter)*-1)]">
            <div className="rule-top-strong flex items-baseline justify-between gap-4 pt-3 pb-3">
              <p className="type-label flex flex-wrap items-baseline gap-x-2 text-ink-secondary">
                <span>Espécimen 01</span>
                <span aria-hidden="true" className="text-ink-meta">
                  /
                </span>
                <span className="scientific-name normal-case">
                  {TURTLE.scientificName}
                </span>
              </p>
              <p className="type-label-figure shrink-0 text-ink-meta-text">
                FIG. 01
              </p>
            </div>

            <div ref={artRef} className="relative">
              <span
                aria-hidden="true"
                className="type-ghost pointer-events-none absolute top-1/2 right-0 -translate-y-1/2 text-ink/[0.03]"
              >
                01
              </span>

              <div className="relative z-[1]">
                <PhyloPicSilhouette
                  asset={TURTLE}
                  alt=""
                  tone="mint"
                  variant="duotone"
                  reveal={inView}
                  pulseKey={artKey}
                  interactive
                  stageClassName="aspect-[4/3]"
                  className="w-full"
                />
              </div>
            </div>

            <div className="rule-top-strong flex flex-col gap-1 pt-3 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
              <div className="min-w-0">
                <p className="type-meta flex flex-wrap items-center gap-x-1 text-ink-secondary">
                  <a
                    href={TURTLE.sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="scientific-name inline-flex min-h-11 items-center underline decoration-[var(--hairline)] decoration-1 underline-offset-4 transition-colors duration-150 ease-out-strong hover:text-ink hover:decoration-[var(--hairline-strong)]"
                  >
                    {TURTLE.scientificName}
                  </a>
                  <span aria-hidden="true" className="text-ink-meta">
                    /
                  </span>
                  <span className="text-ink-meta-text">Testudines</span>
                </p>

                <p className="type-meta flex flex-wrap items-center gap-x-1 text-ink-meta-text sm:-mt-1">
                  <a
                    href={TURTLE.sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-11 items-center gap-1 underline decoration-[var(--hairline)] decoration-1 underline-offset-4 transition-colors duration-150 ease-out-strong hover:text-ink hover:decoration-[var(--hairline-strong)]"
                  >
                    {TURTLE.attribution}
                    <span aria-hidden="true">↗</span>
                  </a>
                  <span aria-hidden="true">/</span>
                  <a
                    href={TURTLE.license.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-11 items-center gap-1 underline decoration-[var(--hairline)] decoration-1 underline-offset-4 transition-colors duration-150 ease-out-strong hover:text-ink hover:decoration-[var(--hairline-strong)]"
                  >
                    {TURTLE.license.name}
                    <span aria-hidden="true">↗</span>
                  </a>
                </p>
              </div>

              <button
                type="button"
                onClick={() => setArtKey((key) => key + 1)}
                aria-label={`Reanimar la silueta de ${TURTLE.scientificName}`}
                className="inline-flex min-h-11 shrink-0 items-center gap-2 self-start font-mono text-[11px] uppercase tracking-[0.12em] text-ink-secondary underline-offset-4 transition-colors duration-150 ease-out-strong hover:text-ink hover:underline focus-visible:underline"
              >
                Reanimar
                <span aria-hidden="true">↻</span>
              </button>
            </div>
          </div>
        </div>

        <div className="rule-top type-meta mt-16 flex flex-col gap-2 pt-4 text-ink-meta-text sm:mt-24 sm:flex-row sm:items-center sm:justify-between">
          <p>08 siluetas · 05 efectos · 00 rásters</p>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-6">
            <p>PhyloPic / local-first</p>
            <span
              aria-hidden="true"
              className="hidden h-3 w-px bg-[var(--hairline)] sm:block"
            />
            <p>Desplázate para leer el catálogo</p>
          </div>
        </div>
      </div>
    </section>
  )
}
