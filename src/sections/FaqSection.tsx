import { useState } from 'react'
import type { ReactNode } from 'react'
import { TortoiseLineArt } from '../components/animals'
import { Ripple } from '../components/effects'
import { SectionHeading } from '../components/ui/SectionHeading'
import { SpecimenPlaceholder, SpecimenStage } from '../components/ui/SpecimenStage'
import { useInView } from '../hooks/useInView'
import { cn } from '../lib/cn'

interface FaqItem {
  question: string
  answer: ReactNode
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: '¿De verdad no hay ni una sola imagen PNG o JPG en el sitio?',
    answer:
      'Sí. Incluso el fondo de escamas y el favicon son SVG puro, y el pipeline de GitHub Actions falla automáticamente si alguien intenta subir una imagen raster.',
  },
  {
    question: '¿Por qué reptiles y tortugas?',
    answer:
      'Porque son mis animales favoritos y sus formas geométricas —caparazones, escamas y siluetas orgánicas— son el lienzo perfecto para probar Low-Poly y Line-Art.',
  },
  {
    question: '¿Qué stack impulsa ProwLab?',
    answer:
      'Vite, React, TypeScript, Tailwind CSS 4 y Anime.js 5, todo desplegado de forma automática en GitHub Pages.',
  },
  {
    question: '¿Puedo inspeccionar o reutilizar los efectos?',
    answer: (
      <>
        Claro. Todo el código es público en mi repositorio de GitHub bajo el usuario{' '}
        <code className="font-mono text-[0.92em] text-neon-mint">isaaca-dev</code> (
        <code className="font-mono text-[0.92em] text-neon-mint">prow_ag</code>).
      </>
    ),
  },
]

const FAQ_PLATES = [0, 2, 4, 5] as const

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  const [activePlate, setActivePlate] = useState(0)
  const { ref: artRef, inView } = useInView<HTMLDivElement>()

  const toggleQuestion = (index: number) => {
    const next = openIndex === index ? null : index
    setOpenIndex(next)
    if (next !== null) setActivePlate(FAQ_PLATES[next] ?? 0)
  }

  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="scroll-mt-32 md:scroll-mt-24 border-b border-pure-white/10 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionHeading
          id="faq-title"
          eyebrow="04 // PREGUNTAS FRECUENTES"
          title="Bajo el caparazón."
          className="max-w-3xl"
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[0.88fr_1.12fr] lg:items-start lg:gap-8">
          <div>
            <SpecimenStage
              label="Espécimen 05 / Testudines"
              meta="Line-Art · 6 placas"
            >
              <div ref={artRef} className="aspect-[4/3] w-full">
                {inView ? (
                  <TortoiseLineArt
                    className="h-full w-full"
                    activePlate={activePlate}
                    onPlateSelect={setActivePlate}
                  />
                ) : (
                  <SpecimenPlaceholder
                    fill
                    label="IntersectionObserver / caparazón"
                    className="border-0 bg-transparent"
                  />
                )}
              </div>
            </SpecimenStage>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[8px] uppercase tracking-[0.14em] text-pure-white/35">
              <span>
                Placa <span className="text-neon-mint">{String(activePlate + 1).padStart(2, '0')}</span> / 06
              </span>
              <span>Haz clic en el caparazón</span>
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
                    'overflow-hidden rounded-2xl border bg-obsidian/45 transition-colors duration-300',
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
                          'size-4 shrink-0 transition-transform duration-300',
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
                      'grid transition-[grid-template-rows] duration-300 ease-out',
                      open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="px-4 pb-5 pl-[3rem] text-sm leading-6 text-pure-white/55 sm:px-5 sm:pl-[3.5rem]">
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
