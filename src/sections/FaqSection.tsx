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
      'Sí. El fondo de escamas y el favicon son SVG puro, y el pipeline de GitHub Actions falla si alguien intenta subir una imagen raster.',
  },
  {
    question: '¿De dónde salen las siluetas?',
    answer:
      'De PhyloPic. Cada SVG se descarga del archivo vectorial original, se optimiza con SVGO y se registra con UUID, autor, licencia y URL de origen. Ocho especies, todas con licencia CC0 o CC BY.',
  },
  {
    question: '¿Por qué reptiles?',
    answer:
      'Sus anatomías —caparazones, escamas, mandíbulas— se leen con claridad como silueta. PhyloPic aporta el rigor científico; la dirección de arte las convierte en ProwLab.',
  },
  {
    question: '¿Con qué está construido ProwLab?',
    answer:
      'Vite 8, React 19, TypeScript, Tailwind CSS 4, Anime.js 5 y despliegue automático en GitHub Pages.',
  },
  {
    question: '¿Qué ocurre si activo el movimiento reducido?',
    answer:
      'Cada efecto consulta la preferencia de movimiento reducido: el líquido salta al estado final, la transición a carga no anima, la onda no se crea y la silueta aparece sin recorte.',
  },
]

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  const [pulseKey, setPulseKey] = useState(0)
  const { ref: artRef, inView } = useInView<HTMLDivElement>()
  const { ref: listRef, inView: listInView } = useInView<HTMLDivElement>({
    threshold: 0.1,
    rootMargin: '0px 0px -8% 0px',
  })

  const toggleQuestion = (index: number) => {
    if (openIndex === index) {
      setOpenIndex(null)
      return
    }

    setOpenIndex(index)
    setPulseKey((key) => key + 1)
  }

  const openLabel = openIndex === null ? '00' : String(openIndex + 1).padStart(2, '0')

  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="rule-bottom scroll-mt-28 py-16 lg:py-24 xl:py-32 md:scroll-mt-24"
    >
      <div className="container-page">
        <div className="split-3-9">
          <div className="sc-pin">
            <SectionHeading
              id="faq-title"
              eyebrow="04 / Preguntas"
              title="Lo que hay bajo la piel."
              description="Curaduría, construcción y decisiones de movimiento, sin letra pequeña."
              size="rail"
            />

            <div className="mt-6">
              <SpecimenStage
                label="Espécimen 05 / Testudo hermanni"
                meta="Testudinidae · Carola Mauel / CC0 1.0"
                sourceUrl={TORTOISE.sourceUrl}
                licenseUrl={TORTOISE.license.url}
                figure="FIG. 05"
              >
                <div ref={artRef}>
                  <PhyloPicSilhouette
                    asset={TORTOISE}
                    alt=""
                    tone="chrome"
                    variant="duotone"
                    reveal={inView}
                    pulseKey={pulseKey}
                    interactive
                    stageClassName="aspect-[4/3]"
                  />
                </div>
              </SpecimenStage>
            </div>

            <p className="type-meta mt-4 text-ink-meta-text">
              Abierta <span className="tnum text-mint">{openLabel}</span> / 05
            </p>
          </div>

          <div ref={listRef}>
            {FAQ_ITEMS.map((item, index) => {
              const open = openIndex === index
              const panelId = `faq-panel-${index}`
              const buttonId = `faq-question-${index}`

              return (
                <div
                  key={item.question}
                  className={cn(
                    'sc-reveal border-t',
                    open
                      ? 'border-t-[color:var(--hairline-strong)]'
                      : 'border-t-[color:var(--hairline)]',
                    index === FAQ_ITEMS.length - 1 &&
                      'border-b border-b-[color:var(--hairline)]',
                  )}
                  data-inview={listInView || undefined}
                >
                  <h3 className="m-0">
                    <Ripple
                      unstyled
                      rippleColor="mint"
                      id={buttonId}
                      aria-expanded={open}
                      aria-controls={panelId}
                      onClick={() => toggleQuestion(index)}
                      className="group min-h-16 w-full px-0 text-left lg:min-h-20"
                    >
                      <span className="flex w-full items-center gap-4 py-4 lg:py-6">
                        <span
                          aria-hidden="true"
                          className={cn(
                            'type-meta w-6 shrink-0 tnum',
                            open ? 'text-mint' : 'text-ink-meta-text',
                          )}
                        >
                          {String(index + 1).padStart(2, '0')}
                        </span>

                        <span
                          className={cn(
                            'type-title-1 flex-1 text-left transition-colors duration-200 ease-out-strong max-lg:[font-size:var(--text-title-2)] max-lg:[line-height:var(--leading-title-2)] max-lg:[letter-spacing:var(--tracking-title-2)]',
                            open
                              ? 'text-ink'
                              : 'text-ink-secondary group-hover:text-ink',
                          )}
                        >
                          {item.question}
                        </span>

                        <span
                          aria-hidden="true"
                          className={cn(
                            'relative size-5 shrink-0',
                            open ? 'text-mint' : 'text-ink-secondary',
                          )}
                        >
                          <span className="absolute top-1/2 left-0 h-px w-5 -translate-y-1/2 bg-current" />
                          <span
                            className={cn(
                              'absolute top-0 left-1/2 h-5 w-px -translate-x-1/2 bg-current transition-transform duration-[160ms] ease-in-out-strong',
                              open && 'rotate-90',
                            )}
                          />
                        </span>
                      </span>
                    </Ripple>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    aria-hidden={!open}
                    className={cn(open ? 'block' : 'hidden')}
                  >
                    <div
                      className={cn(
                        'transition-opacity duration-[160ms] ease-out-strong',
                        open ? 'opacity-100 starting:opacity-0' : 'opacity-0',
                      )}
                    >
                      <p className="type-body measure-faq pb-6 pl-6 text-ink-secondary lg:pl-12">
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
