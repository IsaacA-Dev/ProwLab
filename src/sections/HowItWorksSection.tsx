import { useState } from 'react'
import { GeckoLineArt } from '../components/animals'
import { Ripple } from '../components/effects'
import { SectionHeading } from '../components/ui/SectionHeading'
import { SpecimenPlaceholder, SpecimenStage } from '../components/ui/SpecimenStage'
import { useInView } from '../hooks/useInView'
import { cn } from '../lib/cn'

const STEPS = [
  {
    title: 'Geometría SVG',
    description:
      'Diseñamos reptiles en Low-Poly (<polygon>), Line-Art (<path>) y siluetas anatómicas curadas de PhyloPic.',
  },
  {
    title: 'Coreografía con Anime.js',
    description:
      'Conectamos helpers tipados para line-drawing, stagger de polígonos y morphing con física spring.',
  },
  {
    title: 'Zero-Raster CI/CD',
    description:
      'Un script automatizado verifica que no exista ningún archivo raster antes de compilar y desplegar en GitHub Pages.',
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
      className="scroll-mt-32 md:scroll-mt-24 border-b border-pure-white/10 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionHeading
          id="how-it-works-title"
          eyebrow="03 // ARQUITECTURA"
          title="Del trazo al despliegue en tres pasos."
          className="max-w-3xl"
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-8">
          <div className="lg:order-2">
            <SpecimenStage
              label="Espécimen 04 / Gekko gecko"
              meta="Line-Art · motion path"
            >
              <div ref={artRef} className="aspect-[4/3] w-full">
                {inView ? (
                  <GeckoLineArt className="h-full w-full" pulseKey={pulseKey} />
                ) : (
                  <SpecimenPlaceholder
                    fill
                    label="IntersectionObserver / ruta de pulso"
                    className="border-0 bg-transparent"
                  />
                )}
              </div>
            </SpecimenStage>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[8px] uppercase tracking-[0.14em] text-pure-white/35">
              <span>
                Paso activo <span className="text-neon-mint">0{activeStep + 1}</span>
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

          <div className="grid gap-3 lg:order-1">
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
                    'rounded-2xl border px-4 py-4 text-left transition-colors duration-300 sm:px-5',
                    active
                      ? 'border-neon-mint/40 bg-neon-mint/[0.055]'
                      : 'border-pure-white/10 bg-obsidian/40 hover:border-pure-white/25 hover:bg-petrol-green/20',
                  )}
                >
                  <span className="flex w-full items-start gap-4">
                    <span
                      className={cn(
                        'flex size-9 shrink-0 items-center justify-center rounded-full border font-mono text-[9px]',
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
                            'size-4 shrink-0 transition-all duration-300',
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
