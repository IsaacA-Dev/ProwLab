import { useState } from 'react'
import type { CSSProperties } from 'react'
import { PHYLOPIC_ASSETS, PhyloPicSilhouette } from '../components/animals'
import { GlowBorder } from '../components/effects'
import { SectionHeading } from '../components/ui/SectionHeading'
import { SpecimenStage } from '../components/ui/SpecimenStage'
import { useInView } from '../hooks/useInView'
import { cn } from '../lib/cn'

const VIPER = PHYLOPIC_ASSETS[1]

const PROBLEMS = [
  {
    title: 'Assets que pesan y se pixelan',
    description:
      'Las fotos rasterizadas inflan el bundle y pierden nitidez al escalar. Su anatomía no se puede animar por partes.',
    meta: 'peso / nitidez / bundle',
  },
  {
    title: 'Interfaces planas y predecibles',
    description:
      'El desvanecido de 200 ms ya no comunica intención. No hay física, ni respuesta, ni memoria.',
    meta: 'movimiento / respuesta / memoria',
  },
  {
    title: 'Miedo a experimentar',
    description:
      'En proyectos corporativos casi nunca hay espacio para morphing, trazos reactivos o siluetas que respiran.',
    meta: 'cultura / riesgo / oficio',
  },
] as const

export function ProblemSection() {
  const [artKey, setArtKey] = useState(0)
  const { ref: artRef, inView } = useInView<HTMLDivElement>()
  const { ref: listRef, inView: listInView } = useInView<HTMLOListElement>({
    threshold: 0.12,
    rootMargin: '0px 0px -8% 0px',
  })

  return (
    <section
      id="problem"
      aria-labelledby="problem-title"
      className="scene-problem rule-bottom scroll-mt-28 py-16 lg:py-24 xl:py-32 md:scroll-mt-24"
    >
      <div className="container-page">
        <div className="split-5-7 items-end">
          <SectionHeading
            id="problem-title"
            eyebrow="01 / Problema"
            title="La web se siente igual en todas partes."
            description="Plantillas genéricas, fotos de stock de 4 MB y botones sin vida. La fauna vectorial quedó atrapada en el mismo layout de siempre."
          />
          <p className="type-meta text-ink-meta-text lg:pb-2 lg:text-right">
            Tres fricciones.
            <br />
            Un criterio editorial.
          </p>
        </div>

        <div className="split-5-7 rule-top mt-8 pt-8 lg:mt-16 lg:pt-16">
          <div ref={artRef} className="sc-pin">
            <SpecimenStage
              label="Espécimen 02 / Vipera berus"
              meta="Viperidae · Beth Reinke / CC0 1.0"
              sourceUrl={VIPER.sourceUrl}
              licenseUrl={VIPER.license.url}
              figure="FIG. 02"
            >
              <div className="sc-problem-art relative">
                <PhyloPicSilhouette
                  key={artKey}
                  asset={VIPER}
                  alt=""
                  tone="ultraviolet"
                  variant="duotone"
                  reveal={inView}
                  interactive
                  parallax={14}
                  stageClassName="aspect-[4/3]"
                />
              </div>
            </SpecimenStage>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-[color:var(--hairline)] pt-2">
              <p className="type-meta measure-desc text-ink-meta-text">
                La silueta conserva la anatomía real. La dirección de arte la vuelve ProwLab.
              </p>
              <button
                type="button"
                onClick={() => setArtKey((key) => key + 1)}
                className="type-label inline-flex min-h-11 shrink-0 items-center gap-2 text-ink-secondary transition-colors duration-150 ease-out-strong hover:text-ink focus-visible:text-ink hover:underline focus-visible:underline decoration-1 underline-offset-4"
              >
                Reanimar
                <span aria-hidden="true">↻</span>
              </button>
            </div>
          </div>

          <ol ref={listRef}>
            {PROBLEMS.map((problem, index) => (
              <li
                key={problem.title}
                className="sc-reveal"
                data-inview={listInView || undefined}
                style={{ '--sc-delay': `${index * 60}ms` } as CSSProperties}
              >
                <GlowBorder
                  glowColor="purple"
                  className={cn(
                    index === 0 && 'border-t-[color:var(--hairline-strong)]!',
                    index === PROBLEMS.length - 1 &&
                      'border-b border-b-[color:var(--hairline)]',
                  )}
                >
                  <div className="flex gap-4 py-6 lg:gap-6 lg:py-8">
                    <span className="type-meta w-6 shrink-0 pt-1 text-ink-meta-text tnum">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <div className="min-w-0">
                      <h3 className="type-display-3 text-ink">{problem.title}</h3>
                      <p className="type-body measure-lead mt-3 text-ink-secondary">
                        {problem.description}
                      </p>
                      <p className="type-meta mt-6 text-ink-meta-text">{problem.meta}</p>
                    </div>
                  </div>
                </GlowBorder>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
