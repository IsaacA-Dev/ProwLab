import { useState } from 'react'
import { PHYLOPIC_ASSETS, PhyloPicSilhouette } from '../components/animals'
import { Ripple } from '../components/effects'
import { SectionHeading } from '../components/ui/SectionHeading'
import { SpecimenStage } from '../components/ui/SpecimenStage'
import { useInView } from '../hooks/useInView'
import { cn } from '../lib/cn'

const GECKO = PHYLOPIC_ASSETS[3]

const STEPS = [
  {
    title: 'Curaduría anatómica',
    description:
      'Elegimos siluetas PhyloPic con vector SVG y licencia abierta. Cada una se registra con UUID, autor, fuente y licencia.',
  },
  {
    title: 'Dirección de arte vectorial',
    description:
      'Duotono, luz y escala editorial sobre la anatomía real. Capas enmascaradas, sin inyectar markup remoto.',
  },
  {
    title: 'Coreografía Anime.js 5',
    description:
      'Reveal por clip-path, paralaje contenido y micro-interacciones que se apagan con reduced motion.',
  },
] as const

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
      className="scene-how-it-works scroll-mt-32 border-b border-pure-white/10 py-16 sm:py-20 lg:py-24 md:scroll-mt-24"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionHeading
          id="how-it-works-title"
          eyebrow="03 // ARQUITECTURA"
          title="Del vector al despliegue en tres pasos."
          description="Un pipeline corto y auditable: fauna real, dirección de arte propia y movimiento escrito a mano."
          className="max-w-3xl"
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-8">
          <div className="lg:order-2">
            <SpecimenStage
              label="Espécimen 04 / Gekko gecko"
              meta="PhyloPic · pulso por paso"
              figure="FIG. 04"
            >
              <div ref={artRef} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute top-1 left-2 z-10 font-mono text-[8px] uppercase tracking-[0.18em] text-pure-white/30"
                >
                  Gekkonidae / 13°S
                </span>
                <PhyloPicSilhouette
                  asset={GECKO}
                  alt=""
                  tone="mint"
                  variant="duotone"
                  reveal={inView}
                  pulseKey={pulseKey}
                  interactive
                  ghost
                  parallax={10}
                  stageClassName="aspect-[4/3]"
                />
                <div className="pointer-events-none absolute inset-x-2 bottom-1 flex items-end justify-between gap-3 font-mono text-[8px] uppercase tracking-[0.16em]">
                  <span className="text-pure-white/45">Gekko gecko</span>
                  <span className="text-neon-mint/70">Gekkonidae</span>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between gap-3 border-t border-pure-white/10 pt-3 font-mono text-[8px] uppercase tracking-[0.14em]">
                <span className="text-pure-white/35">Birgit Szabo / CC0</span>
                <span className="text-neon-mint/70">Motion path</span>
              </div>
            </SpecimenStage>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[8px] uppercase tracking-[0.14em] text-pure-white/35">
              <span>
                Paso activo <span className="text-neon-mint">0{activeStep + 1}</span> / 03
              </span>
              <span className="inline-flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-neon-mint shadow-[0_0_8px_#00dc82]"
                />
                Click en un paso para lanzar el pulso
              </span>
            </div>
          </div>

          <div className="relative grid gap-3 lg:order-1 lg:pl-5">
            <span
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-0 hidden w-px overflow-hidden bg-pure-white/10 lg:block"
            >
              <span className="sc-step-rail__fill absolute inset-0 bg-gradient-to-b from-neon-mint via-neon-mint/70 to-neon-mint/15" />
            </span>
            {STEPS.map((step, index) => {
              const active = activeStep === index
              return (
                <Ripple
                  key={step.title}
                  unstyled
                  rippleColor="mint"
                  aria-pressed={active}
                  onClick={() => selectStep(index)}
                  className={cn(
                    'rounded-2xl border px-4 py-4 text-left transition-[border-color,background-color] duration-200 ease-out-strong sm:px-5',
                    active
                      ? 'border-neon-mint/40 bg-neon-mint/[0.055]'
                      : 'border-pure-white/10 bg-obsidian/40 hover:border-pure-white/25 hover:bg-petrol-green/20',
                  )}
                >
                  <span className="flex w-full items-start gap-4">
                    <span
                      className={cn(
                        'flex size-9 shrink-0 items-center justify-center rounded-full border font-mono text-[9px] transition-colors duration-200 ease-out-strong',
                        active
                          ? 'border-neon-mint bg-neon-mint text-obsidian'
                          : 'border-pure-white/15 text-pure-white/45',
                      )}
                    >
                      0{index + 1}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center justify-between gap-3">
                        <span className="font-display text-lg font-medium tracking-[-0.02em] text-pure-white">
                          {step.title}
                        </span>
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 20 20"
                          className={cn(
                            'size-4 shrink-0 transition-colors duration-200 ease-out-strong',
                            active ? 'text-neon-mint' : 'text-pure-white/25',
                          )}
                          fill="none"
                        >
                          {active ? (
                            <path
                              d="M4 10h12M11 5l5 5-5 5"
                              stroke="currentColor"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          ) : (
                            <circle cx="10" cy="10" r="3" stroke="currentColor" strokeWidth="1.5" />
                          )}
                        </svg>
                      </span>
                      <span className="mt-2 block text-sm leading-6 text-pure-white/50">
                        {step.description}
                      </span>
                    </span>
                  </span>
                </Ripple>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
