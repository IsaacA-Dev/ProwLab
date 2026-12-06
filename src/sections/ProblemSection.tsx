import { GlowBorder } from '../components/effects'
import { ViperLineArt } from '../components/animals'
import { SectionHeading } from '../components/ui/SectionHeading'
import { SpecimenPlaceholder, SpecimenStage } from '../components/ui/SpecimenStage'
import { useInView } from '../hooks/useInView'

const PROBLEMS = [
  {
    title: 'Assets pesados y rígidos',
    description:
      'Las imágenes rasterizadas inflan el bundle, se pixelan al escalar y no puedes animar sus partes internas.',
  },
  {
    title: 'Interfaces planas y predecibles',
    description:
      'El clásico cambio de opacidad en hover ya no sorprende ni comunica intención.',
  },
  {
    title: 'Miedo a experimentar',
    description:
      'En proyectos corporativos nunca hay espacio para probar física de resortes, morphing o trazos reactivos al scroll.',
  },
] as const

export function ProblemSection() {
  const { ref: artRef, inView } = useInView<HTMLDivElement>()

  return (
    <section
      id="problem"
      aria-labelledby="problem-title"
      className="scroll-mt-32 md:scroll-mt-24 border-b border-pure-white/10 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionHeading
          id="problem-title"
          eyebrow="01 // EL PROBLEMA"
          title="La web moderna se siente igual en todos lados."
          description="Plantillas genéricas, fotos de stock de 4 MB y botones sin vida que no reaccionan al usuario."
          className="max-w-3xl"
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-[0.9fr_1.1fr] lg:items-stretch">
          <SpecimenStage
            label="Espécimen 02 / Viperidae"
            meta="Line-Art · viewport draw"
            className="h-full"
          >
            <div ref={artRef} className="aspect-[4/3] w-full">
              {inView ? (
                <ViperLineArt className="h-full w-full" />
              ) : (
                <SpecimenPlaceholder
                  fill
                  label="IntersectionObserver / trazando"
                  className="border-0 bg-transparent"
                />
              )}
            </div>
          </SpecimenStage>

          <div className="grid gap-4">
            {PROBLEMS.map((problem, index) => (
              <GlowBorder key={problem.title} glowColor="purple" className="h-full">
                <div className="flex h-full gap-4 p-5 sm:p-6">
                  <span className="font-mono text-[10px] text-ultraviolet">
                    0{index + 1}
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-medium tracking-[-0.025em] text-pure-white">
                      {problem.title}
                    </h3>
                    <p className="mt-2 max-w-xl text-sm leading-6 text-pure-white/55">
                      {problem.description}
                    </p>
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
