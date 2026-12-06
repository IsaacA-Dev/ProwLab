import { useState } from 'react'
import type { ReactNode } from 'react'
import { PHYLOPIC_ASSETS, PhyloPicSilhouette } from '../components/animals'
import { Ripple } from '../components/effects'
import { SectionHeading } from '../components/ui/SectionHeading'
import { SpecimenStage } from '../components/ui/SpecimenStage'
import { useInView } from '../hooks/useInView'
import { cn } from '../lib/cn'

const TORTOISE = PHYLOPIC_ASSETS[4]

interface FaqItem {
  question: string
  answer: ReactNode
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: '¿De verdad no hay ni una sola imagen PNG o JPG en el sitio?',
    answer:
      'Sí. El fondo de escamas y el favicon son SVG puro, y el pipeline de GitHub Actions falla automáticamente si alguien intenta subir una imagen raster.',
  },
  {
    question: '¿De dónde salen las siluetas?',
    answer:
      'De PhyloPic. Cada SVG se descarga desde vectorFile, se optimiza con SVGO y se registra con UUID, autor, licencia y URL de origen. Ocho especies, todas con licencia CC0 o CC BY.',
  },
  {
    question: '¿Por qué reptiles?',
    answer:
      'Sus anatomías —caparazones, escamas, mandíbulas— se leen con claridad como silueta. PhyloPic aporta el rigor científico; la dirección de arte las convierte en ProwLab.',
  },
  {
    question: '¿Qué stack impulsa ProwLab?',
    answer:
      'Vite 8, React 19, TypeScript, Tailwind CSS 4, Anime.js 5 y despliegue automático en GitHub Pages.',
  },
  {
    question: '¿Cómo se comporta con reduced motion?',
    answer:
      'Cada efecto consulta prefers-reduced-motion: el líquido salta al estado final, el morph no anima, el ripple no se crea y la silueta aparece sin clip-path.',
  },
]

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  const [pulseKey, setPulseKey] = useState(0)
  const { ref: artRef, inView } = useInView<HTMLDivElement>()

  const toggleQuestion = (index: number) => {
    const next = openIndex === index ? null : index
    setOpenIndex(next)
    if (next !== null) setPulseKey((key) => key + 1)
  }

  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="scroll-mt-32 border-b border-pure-white/10 py-16 sm:py-20 lg:py-24 md:scroll-mt-24"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionHeading
          id="faq-title"
          eyebrow="04 // PREGUNTAS FRECUENTES"
          title="Lo que hay bajo la piel."
          description="Curaduría, stack y decisiones de movimiento, sin letra pequeña."
          className="max-w-3xl"
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[0.88fr_1.12fr] lg:items-start lg:gap-8">
          <div>
            <SpecimenStage
              label="Espécimen 05 / Testudo hermanni"
              meta="PhyloPic · duotono cromado"
              figure="FIG. 05"
            >
              <div ref={artRef} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute top-1 left-2 z-10 font-mono text-[8px] uppercase tracking-[0.18em] text-pure-white/30"
                >
                  Testudinidae / 41°N
                </span>
                <PhyloPicSilhouette
                  asset={TORTOISE}
                  alt=""
                  tone="chrome"
                  variant="duotone"
                  reveal={inView}
                  pulseKey={pulseKey}
                  interactive
                  ghost
                  stageClassName="aspect-[4/3]"
                />
                <div className="pointer-events-none absolute inset-x-2 bottom-1 flex items-end justify-between gap-3 font-mono text-[8px] uppercase tracking-[0.16em]">
                  <span className="text-pure-white/45">Testudo hermanni</span>
                  <span className="text-neon-mint/70">Testudinidae</span>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between gap-3 border-t border-pure-white/10 pt-3 font-mono text-[8px] uppercase tracking-[0.14em]">
                <span className="text-pure-white/35">Carola Mauel / CC0</span>
                <span className="text-neon-mint/70">Pulso por respuesta</span>
              </div>
            </SpecimenStage>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[8px] uppercase tracking-[0.14em] text-pure-white/35">
              <span>
                Abierta{' '}
                <span className="text-neon-mint">
                  {openIndex === null ? '00' : `0${openIndex + 1}`}
                </span>{' '}
                / 05
              </span>
              <span>Una respuesta a la vez</span>
            </div>
          </div>

          <div className="space-y-3">
            {FAQ_ITEMS.map((item, index) => {
              const open = openIndex === index
              const panelId = `faq-panel-${index}`

              return (
                <div
                  key={item.question}
                  className={cn(
                    'overflow-hidden rounded-2xl border bg-obsidian/45 transition-colors duration-200 ease-out-strong',
                    open
                      ? 'border-neon-mint/30'
                      : 'border-pure-white/10 hover:border-pure-white/20',
                  )}
                >
                  <Ripple
                    unstyled
                    rippleColor={open ? 'mint' : 'purple'}
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => toggleQuestion(index)}
                    className="px-4 py-4 hover:bg-pure-white/[0.025] sm:px-5"
                  >
                    <span className="flex w-full items-center gap-4">
                      <span className="font-mono text-[9px] text-neon-mint">0{index + 1}</span>
                      <span className="flex-1 text-left font-display text-base font-medium tracking-[-0.01em] text-pure-white sm:text-lg">
                        {item.question}
                      </span>
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 20 20"
                        className={cn(
                          'size-4 shrink-0 transition-[rotate,color] duration-200 ease-in-out-strong',
                          open ? 'rotate-45 text-neon-mint' : 'text-pure-white/35',
                        )}
                        fill="none"
                      >
                        <path
                          d="M10 3v14M3 10h14"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                        />
                      </svg>
                    </span>
                  </Ripple>

                  <div
                    id={panelId}
                    aria-hidden={!open}
                    className={cn(
                      'grid transition-[grid-template-rows] duration-200 ease-out-strong',
                      open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
                    )}
                  >
                    <div className="overflow-hidden">
                      <p
                        className={cn(
                          'px-4 pb-5 pl-[3rem] text-sm leading-6 text-pure-white/55 transition-opacity duration-200 ease-out-strong sm:px-5 sm:pl-[3.5rem]',
                          open ? 'opacity-100' : 'opacity-0',
                        )}
                      >
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
