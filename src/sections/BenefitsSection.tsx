import { useState } from 'react'
import type { ReactNode } from 'react'
import { ChameleonLowPoly } from '../components/animals'
import { GlowBorder, Shine } from '../components/effects'
import { SectionHeading } from '../components/ui/SectionHeading'
import { SpecimenPlaceholder, SpecimenStage } from '../components/ui/SpecimenStage'
import { useInView } from '../hooks/useInView'

interface Benefit {
  title: string
  description: ReactNode
}

const BENEFITS: Benefit[] = [
  {
    title: 'Escalado infinito, peso mínimo',
    description: (
      <>
        Cada reptil y textura de escamas vive en el DOM como{' '}
        <code className="font-mono text-[0.9em] text-neon-mint">&lt;svg&gt;</code> puro.
        Nitidez perfecta en cualquier pantalla.
      </>
    ),
  },
  {
    title: 'Control quirúrgico por nodo',
    description: (
      <>
        Al ser código, cada{' '}
        <code className="font-mono text-[0.9em] text-neon-mint">&lt;polygon&gt;</code> y{' '}
        <code className="font-mono text-[0.9em] text-neon-mint">&lt;path&gt;</code> responde a
        eventos del cursor, clics o scroll.
      </>
    ),
  },
  {
    title: 'Accesibilidad sin sacrificar estilo',
    description: (
      <>
        Todas las animaciones respetan{' '}
        <code className="font-mono text-[0.9em] text-neon-mint">prefers-reduced-motion</code> y
        navegación por teclado.
      </>
    ),
  },
  {
    title: 'Arquitectura reutilizable',
    description:
      'Los 5 efectos están encapsulados en componentes tipados listos para llevar a otros proyectos.',
  },
]

function BenefitCard({
  index,
  benefit,
  variant,
  onActivate,
}: {
  index: number
  benefit: Benefit
  variant: 'glow' | 'shine'
  onActivate: () => void
}) {
  const content = (
    <div className="flex h-full flex-col p-5 sm:p-6">
      <div className="flex items-center justify-between gap-3 font-mono text-[8px] uppercase tracking-[0.15em]">
        <span className="text-neon-mint">0{index + 1}</span>
        <span className="text-pure-white/35">hover / focus</span>
      </div>
      <h3 className="mt-7 font-display text-xl font-medium tracking-[-0.025em] text-pure-white">
        {benefit.title}
      </h3>
      <p className="mt-2 text-sm leading-6 text-pure-white/55">{benefit.description}</p>
    </div>
  )

  const interactionProps = {
    tabIndex: 0,
    onPointerEnter: onActivate,
    onFocus: onActivate,
    onClick: onActivate,
    'aria-label': `${benefit.title}. Activar camuflaje del camaleón.`,
  } as const

  if (variant === 'glow') {
    return (
      <GlowBorder glowColor="mint" className="h-full" {...interactionProps}>
        {content}
      </GlowBorder>
    )
  }

  return (
    <Shine className="h-full bg-petrol-green/15" {...interactionProps}>
      {content}
    </Shine>
  )
}

export function BenefitsSection() {
  const [camouflageKey, setCamouflageKey] = useState(0)
  const { ref: artRef, inView } = useInView<HTMLDivElement>()

  const triggerCamouflage = () => setCamouflageKey((key) => key + 1)

  return (
    <section
      id="benefits"
      aria-labelledby="benefits-title"
      className="scroll-mt-32 md:scroll-mt-24 border-b border-pure-white/10 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionHeading
          id="benefits-title"
          eyebrow="02 // LA SOLUCIÓN"
          title="Vectores que se adaptan como un camaleón."
          className="max-w-3xl"
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[0.86fr_1.14fr] lg:items-start lg:gap-8">
          <div className="lg:sticky lg:top-28">
            <SpecimenStage
              label="Espécimen 03 / Chamaeleonidae"
              meta="Low-Poly · camo wave"
            >
              <div ref={artRef} className="aspect-[4/3] w-full">
                {inView ? (
                  <ChameleonLowPoly
                    className="h-full w-full"
                    camouflageKey={camouflageKey}
                  />
                ) : (
                  <SpecimenPlaceholder
                    fill
                    label="IntersectionObserver / camuflaje"
                    className="border-0 bg-transparent"
                  />
                )}
              </div>
            </SpecimenStage>
            <p className="mt-3 font-mono text-[8px] uppercase leading-5 tracking-[0.14em] text-pure-white/35">
              Hover, focus o click en un bloque
              <br />
              <span className="text-neon-mint">→ ola de camuflaje del camaleón</span>
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {BENEFITS.map((benefit, index) => (
              <BenefitCard
                key={benefit.title}
                index={index}
                benefit={benefit}
                variant={index === 0 || index === 3 ? 'glow' : 'shine'}
                onActivate={triggerCamouflage}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
