import { PHYLOPIC_ASSETS, PhyloPicSilhouette } from '../components/animals'
import { GlowBorder } from '../components/effects'
import { SectionHeading } from '../components/ui/SectionHeading'
import { SpecimenStage } from '../components/ui/SpecimenStage'
import { useInView } from '../hooks/useInView'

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
      'El fade de 200 ms en hover ya no comunica intención. No hay física, no hay respuesta, no hay memoria.',
    meta: 'motion / respuesta / memoria',
  },
  {
    title: 'Miedo a experimentar',
    description:
      'En proyectos corporativos casi nunca hay espacio para morphing, trazos reactivos o siluetas que respiran.',
    meta: 'cultura / riesgo / craft',
  },
] as const

export function ProblemSection() {
  const { ref: artRef, inView } = useInView<HTMLDivElement>()

  return (
    <section
      id="problem"
      aria-labelledby="problem-title"
      className="scene-problem scroll-mt-32 border-b border-pure-white/10 py-16 sm:py-20 lg:py-24 md:scroll-mt-24"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionHeading
          id="problem-title"
          eyebrow="01 // EL PROBLEMA"
          title="La web moderna se siente igual en todos lados."
          description="Plantillas genéricas, fotos de stock de 4 MB y botones sin vida. La fauna vectorial quedó atrapada en el mismo layout de siempre."
          className="max-w-3xl"
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div className="sc-pin flex flex-col">
            <SpecimenStage
              label="Espécimen 02 / Vipera berus"
              meta="PhyloPic · duotono ultravioleta"
              figure="FIG. 02"
              className="h-full"
            >
              <div ref={artRef} className="sc-problem-art relative isolate">
                <div
                  aria-hidden="true"
                  className="sc-problem-aura pointer-events-none absolute inset-0 -z-10"
                />
                <span
                  aria-hidden="true"
                  className="absolute top-1 left-2 z-10 font-mono text-[8px] uppercase tracking-[0.18em] text-pure-white/30"
                >
                  Viperinae / 61°N
                </span>
                <PhyloPicSilhouette
                  asset={VIPER}
                  alt=""
                  tone="ultraviolet"
                  variant="duotone"
                  reveal={inView}
                  interactive
                  parallax={14}
                  stageClassName="aspect-[4/3]"
                />
                <div className="pointer-events-none absolute inset-x-2 bottom-1 flex items-end justify-between gap-3 font-mono text-[8px] uppercase tracking-[0.16em]">
                  <span className="text-pure-white/45">Vipera berus</span>
                  <span className="text-ultraviolet/80">Viperidae</span>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between gap-3 border-t border-pure-white/10 pt-3 font-mono text-[8px] uppercase tracking-[0.14em]">
                <span className="text-pure-white/35">Beth Reinke / CC0</span>
                <span className="text-ultraviolet/70">Hover · focus</span>
              </div>
            </SpecimenStage>
            <p className="mt-3 font-mono text-[8px] uppercase leading-5 tracking-[0.14em] text-pure-white/35">
              La silueta conserva la anatomía real
              <br />
              <span className="text-ultraviolet">→ la dirección de arte la vuelve ProwLab</span>
            </p>
          </div>

          <div className="grid gap-4 lg:gap-6">
            {PROBLEMS.map((problem, index) => (
              <GlowBorder
                key={problem.title}
                glowColor="purple"
                className="h-full lg:min-h-[15.5rem]"
              >
                <div className="flex h-full gap-4 p-5 sm:p-6">
                  <span className="font-mono text-[10px] text-ultraviolet">
                    0{index + 1}
                  </span>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <h3 className="font-display text-xl font-medium tracking-[-0.025em] text-pure-white">
                      {problem.title}
                    </h3>
                    <p className="mt-2 max-w-xl text-sm leading-6 text-pure-white/55">
                      {problem.description}
                    </p>
                    <div className="mt-auto flex items-center justify-between gap-3 border-t border-pure-white/5 pt-3 font-mono text-[8px] uppercase tracking-[0.14em] text-pure-white/25">
                      <span>{problem.meta}</span>
                      <span className="text-ultraviolet/50">0{index + 1}</span>
                    </div>
                  </div>
                </div>
              </GlowBorder>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
