import { useState } from 'react'
import { PHYLOPIC_ASSETS, PhyloPicSilhouette } from '../components/animals'
import { Ripple } from '../components/effects'
import { useInView } from '../hooks/useInView'
import { cn } from '../lib/cn'

const GECKO = PHYLOPIC_ASSETS[3]

const STEPS = [
  {
    title: 'Curaduría anatómica',
    description:
      'Elegimos siluetas PhyloPic con vector SVG y licencia abierta. Cada una se registra con UUID, autor, fuente y licencia.',
    meta: 'UUID · autor · licencia',
  },
  {
    title: 'Dirección de arte vectorial',
    description:
      'Duotono, luz y escala editorial sobre la anatomía real. Capas enmascaradas, sin inyectar markup remoto.',
    meta: 'SVGO · máscara CSS',
  },
  {
    title: 'Coreografía Anime.js 5',
    description:
      'Reveal por clip-path, paralaje contenido y micro-interacciones que se apagan con reduced motion.',
    meta: 'Anime.js 5 · reduced motion',
  },
] as const

/**
 * Proceso editorial · índice técnico de tres pasos.
 *
 * La lista es un ledger de filas con un raíl de 1 px; el clic activa el paso y
 * dispara el pulso del gecko. No hay tarjetas, badges circulares ni flechas
 * decorativas: la jerarquía la sostienen los numerales y las reglas.
 */
export function HowItWorksSection() {
  const [activeStep, setActiveStep] = useState(0)
  const [pulseKey, setPulseKey] = useState(0)
  const { ref: artRef, inView } = useInView<HTMLDivElement>()

  const selectStep = (index: number) => {
    setActiveStep(index)
    setPulseKey((key) => key + 1)
  }

  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-title"
      className="scene-how-it-works scroll-mt-28 border-b border-[color:var(--hairline)] py-16 md:py-24 lg:scroll-mt-24 lg:py-32"
    >
      <div className="editorial-container">
        <div className="grid gap-8 border-b border-[color:var(--hairline)] pb-12 lg:grid-cols-12 lg:items-end lg:gap-6 lg:pb-16">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-6 bg-mint/55" />
              <p className="type-label text-mint">03 / Proceso</p>
            </div>
            <h2
              id="how-it-works-title"
              className="type-display-2 mt-4 max-w-[18ch] text-ink text-balance"
            >
              Del vector al despliegue en tres pasos.
            </h2>
            <p className="type-lead mt-4 text-ink-secondary">
              Un pipeline corto y auditable: fauna real, dirección de arte propia y
              movimiento escrito a mano.
            </p>
          </div>

          <div className="lg:col-span-5 lg:justify-self-end">
            <p className="type-label text-ink-meta-text">PhyloPic / SVG / Anime.js</p>
            <p className="type-meta mt-2 max-w-[32ch] text-ink-meta-text">
              El clic mueve el índice. El scroll solo mueve el raíl.
            </p>
          </div>
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-5 lg:col-start-8 lg:row-start-1">
            <div className="sc-pin">
              <div className="flex items-baseline justify-between gap-4 border-t border-[color:var(--hairline-strong)] pt-3">
                <p className="type-label-figure min-w-0 truncate text-ink-secondary">
                  Espécimen 04 / Gekko gecko
                </p>
                <span className="type-label-figure shrink-0 text-ink-meta-text" aria-hidden="true">
                  FIG. 04
                </span>
              </div>

              <div
                className="relative mt-4 overflow-hidden"
                style={{
                  background:
                    'linear-gradient(180deg, var(--color-petrol-surface) 0%, var(--color-obsidian) 100%)',
                }}
              >
                <div ref={artRef} className="relative">
                  <PhyloPicSilhouette
                    asset={GECKO}
                    alt=""
                    tone="mint"
                    variant="duotone"
                    reveal={inView}
                    pulseKey={pulseKey}
                    interactive
                    parallax={10}
                    stageClassName="aspect-[4/3]"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-t border-[color:var(--hairline)] pt-3">
                <p className="scientific-name">Gekko gecko</p>
                <p className="type-meta text-ink-meta-text">Gekkonidae</p>
              </div>

              <div className="mt-1 flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
                <p className="type-meta text-ink-meta-text">
                  <a
                    href={GECKO.sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-11 items-center transition-colors hover:text-ink"
                  >
                    Birgit Szabo
                  </a>{' '}
                  /{' '}
                  <a
                    href={GECKO.license.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-11 items-center transition-colors hover:text-mint"
                  >
                    {GECKO.license.name}
                  </a>
                </p>
                <p className="type-meta text-ink-meta-text">Pulso por paso</p>
              </div>
            </div>
          </div>

          <div className="relative lg:col-span-7 lg:col-start-1 lg:row-start-1">
            <span
              aria-hidden="true"
              className="absolute inset-y-0 left-0 w-px overflow-hidden bg-[color:var(--hairline)]"
            >
              <span className="sc-step-rail__fill block h-full w-px bg-mint" />
            </span>

            <ol className="relative m-0 list-none p-0">
              {STEPS.map((step, index) => {
                const active = activeStep === index

                return (
                  <li
                    key={step.title}
                    className="relative border-t border-[color:var(--hairline)] last:border-b last:border-[color:var(--hairline)]"
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        'pointer-events-none absolute inset-y-0 left-0 z-10 w-px transition-colors duration-200 ease-out-strong',
                        active ? 'bg-mint' : 'bg-transparent',
                      )}
                    />

                    <Ripple
                      unstyled
                      rippleColor="mint"
                      aria-pressed={active}
                      onClick={() => selectStep(index)}
                      className={cn(
                        'flex w-full py-6 pl-8 text-left transition-colors duration-200 ease-out-strong sm:pl-10 lg:py-8',
                        active ? 'bg-surface' : 'bg-transparent hover:bg-white/[0.02]',
                      )}
                    >
                      <span className="flex w-full items-start gap-4 sm:gap-6">
                        <span
                          aria-hidden="true"
                          className={cn(
                            'type-numeral shrink-0 transition-colors duration-200 ease-out-strong',
                            active ? 'text-ink' : 'text-ink-meta',
                          )}
                        >
                          0{index + 1}
                        </span>

                        <span className="min-w-0 flex-1">
                          <span
                            className={cn(
                              'type-display-3 block text-balance transition-colors duration-200 ease-out-strong',
                              active ? 'text-ink' : 'text-ink-secondary',
                            )}
                          >
                            {step.title}
                          </span>
                          <span className="type-body mt-3 block max-w-[44ch] text-ink-secondary">
                            {step.description}
                          </span>
                          <span className="type-meta mt-4 block text-ink-meta-text">
                            {step.meta}
                          </span>
                        </span>
                      </span>
                    </Ripple>
                  </li>
                )
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
