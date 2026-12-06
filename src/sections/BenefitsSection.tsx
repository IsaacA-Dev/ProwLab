import { useState } from 'react'
import type { ReactNode } from 'react'
import { PHYLOPIC_ASSETS, PhyloPicSilhouette } from '../components/animals'
import { GlowBorder, Shine } from '../components/effects'
import { SectionHeading } from '../components/ui/SectionHeading'
import { SpecimenStage } from '../components/ui/SpecimenStage'
import { useInView } from '../hooks/useInView'
import { cn } from '../lib/cn'

const CHAMELEON = PHYLOPIC_ASSETS[2]

interface Benefit {
  title: string
  description: ReactNode
  span: string
  meta: string
}

const BENEFITS: Benefit[] = [
  {
    title: 'Escala sin perder nitidez',
    description:
      'Cada silueta es un SVG de PhyloPic: nítida a cualquier tamaño, sin recompresión ni artefactos de píxel.',
    span: 'sm:col-span-2 xl:col-span-4',
    meta: 'vector / nitidez',
  },
  {
    title: 'Peso mínimo',
    description:
      'Ocho archivos locales optimizados con SVGO. Sin CDN de imágenes ni texturas rasterizadas.',
    span: 'xl:col-span-2',
    meta: 'SVGO / local',
  },
  {
    title: 'Duotono con dirección',
    description:
      'Mint, ultravioleta y cromo profundo sobre la anatomía real, con aura y sheen contenidos.',
    span: 'xl:col-span-2',
    meta: 'mint / uv / cromo',
  },
  {
    title: 'Interacción real',
    description:
      'Hover, focus y click reaniman la silueta con clip-path, escala elástica y pulsos de Anime.js 5.',
    span: 'sm:col-span-2 xl:col-span-4',
    meta: 'anime.js / pulso',
  },
  {
    title: 'Reduced motion primero',
    description:
      'Cada animación consulta prefers-reduced-motion y fija su estado final sin movimiento.',
    span: 'xl:col-span-3',
    meta: 'reduced-motion',
  },
  {
    title: 'Trazabilidad abierta',
    description:
      'UUID, autor, licencia y URL de origen en cada ficha. Nada de imágenes huérfanas.',
    span: 'xl:col-span-3',
    meta: 'UUID / licencia',
  },
]

function BenefitCard({
  index,
  benefit,
  onActivate,
}: {
  index: number
  benefit: Benefit
  onActivate: () => void
}) {
  const content = (
    <div className="flex h-full flex-col p-5 sm:p-6">
      <div className="flex items-center justify-between gap-3 font-mono text-[8px] uppercase tracking-[0.15em]">
        <span className="text-neon-mint">0{index + 1}</span>
        <span className="text-pure-white/30">hover / focus</span>
      </div>
      <h3 className="mt-7 font-display text-xl font-medium tracking-[-0.025em] text-pure-white">
        {benefit.title}
      </h3>
      <p className="mt-2 text-sm leading-6 text-pure-white/55">{benefit.description}</p>
      <div className="mt-auto flex items-end justify-between gap-3 border-t border-pure-white/5 pt-3">
        <span className="min-w-0 truncate font-mono text-[8px] uppercase tracking-[0.14em] text-pure-white/30">
          {benefit.meta}
        </span>
        <span className="shrink-0 font-mono text-[8px] uppercase tracking-[0.14em] text-neon-mint/60">
          Activar ↗
        </span>
      </div>
    </div>
  )

  const interactionProps = {
    tabIndex: 0,
    onPointerEnter: onActivate,
    onFocus: onActivate,
    onClick: onActivate,
    role: 'group',
    'aria-label': `${benefit.title}. Activar el pulso del camaleón.`,
  } as const

  if (index % 2 === 0) {
    return (
      <GlowBorder
        glowColor="mint"
        className={cn('h-full cursor-pointer', benefit.span)}
        {...interactionProps}
      >
        {content}
      </GlowBorder>
    )
  }

  return (
    <Shine
      className={cn('h-full cursor-pointer bg-petrol-green/15', benefit.span)}
      {...interactionProps}
    >
      {content}
    </Shine>
  )
}

export function BenefitsSection() {
  const [pulseKey, setPulseKey] = useState(0)
  const { ref: artRef, inView } = useInView<HTMLDivElement>()

  const triggerPulse = () => setPulseKey((key) => key + 1)

  return (
    <section
      id="benefits"
      aria-labelledby="benefits-title"
      className="scroll-mt-32 border-b border-pure-white/10 py-16 sm:py-20 lg:py-24 md:scroll-mt-24"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionHeading
          id="benefits-title"
          eyebrow="02 // LA SOLUCIÓN"
          title="Siluetas que se adaptan como un camaleón."
          description="Ocho especies reales, tratadas como piezas editoriales. La anatomía permanece; la luz, el color y el movimiento se coreografían con Anime.js 5."
          className="max-w-3xl"
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[0.82fr_1.18fr] lg:items-start lg:gap-8">
          <div className="lg:sticky lg:top-28">
            <SpecimenStage
              label="Espécimen 03 / Chamaeleo chamaeleon"
              meta="PhyloPic · duotono mint"
              figure="FIG. 03"
            >
              <div ref={artRef} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute top-1 left-2 z-10 font-mono text-[8px] uppercase tracking-[0.18em] text-pure-white/30"
                >
                  Chamaeleonidae / 36°N
                </span>
                <PhyloPicSilhouette
                  asset={CHAMELEON}
                  alt=""
                  tone="mint"
                  variant="duotone"
                  reveal={inView}
                  pulseKey={pulseKey}
                  interactive
                  ghost
                  parallax={12}
                  stageClassName="aspect-[4/3]"
                />
                <div className="pointer-events-none absolute inset-x-2 bottom-1 flex items-end justify-between gap-3 font-mono text-[8px] uppercase tracking-[0.16em]">
                  <span className="text-pure-white/45">Chamaeleo chamaeleon</span>
                  <span className="text-neon-mint/70">Chamaeleonini</span>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between gap-3 border-t border-pure-white/10 pt-3 font-mono text-[8px] uppercase tracking-[0.14em]">
                <span className="text-pure-white/35">Alex Slavenko / CC0</span>
                <span className="text-neon-mint/70">Pulso reactivo</span>
              </div>
            </SpecimenStage>
            <p className="mt-3 font-mono text-[8px] uppercase leading-5 tracking-[0.14em] text-pure-white/35">
              Hover, focus o click en un bloque
              <br />
              <span className="text-neon-mint">→ el camaleón responde con un pulso</span>
            </p>
          </div>

          <div className="grid auto-rows-fr gap-4 sm:grid-cols-2 xl:grid-cols-6">
            {BENEFITS.map((benefit, index) => (
              <BenefitCard
                key={benefit.title}
                index={index}
                benefit={benefit}
                onActivate={triggerPulse}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
