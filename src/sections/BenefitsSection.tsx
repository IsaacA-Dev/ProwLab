import { useState } from 'react'
import type { CSSProperties, PointerEvent as ReactPointerEvent } from 'react'
import { PHYLOPIC_ASSETS, PhyloPicSilhouette } from '../components/animals'
import { SectionHeading } from '../components/ui/SectionHeading'
import { SpecimenStage } from '../components/ui/SpecimenStage'
import { useInView } from '../hooks/useInView'
import { cn } from '../lib/cn'

const CHAMELEON = PHYLOPIC_ASSETS[2]

const SMALL_TITLE =
  'type-title-2 max-lg:[font-size:var(--text-title-1)] max-lg:[line-height:var(--leading-title-1)] max-lg:[letter-spacing:var(--tracking-title-1)]'

const SMALL_DESC =
  'type-small mt-3 text-ink-secondary max-lg:[font-size:var(--text-body)] max-lg:[line-height:var(--leading-body)]'

interface Benefit {
  title: string
  description: string
  meta: string
  span: string
  titleClass: string
  descriptionClass: string
}

const BENEFITS: Benefit[] = [
  {
    title: 'Escala sin perder nitidez',
    description:
      'Cada silueta es un SVG de PhyloPic: nítida a cualquier tamaño, sin recompresión ni artefactos de píxel.',
    meta: 'vector / nitidez',
    span: 'lg:col-span-8',
    titleClass: 'type-display-3',
    descriptionClass: 'type-lead mt-3 text-ink-secondary',
  },
  {
    title: 'Peso mínimo',
    description:
      'Ocho archivos locales optimizados con SVGO. Sin CDN de imágenes ni texturas rasterizadas.',
    meta: 'SVGO / local',
    span: 'lg:col-span-4',
    titleClass: 'type-title-1',
    descriptionClass: SMALL_DESC,
  },
  {
    title: 'Duotono con dirección',
    description:
      'Hueso, grafito y petróleo sobre la anatomía real. El acento solo aparece al interactuar.',
    meta: 'duotono / rim',
    span: 'lg:col-span-4',
    titleClass: 'type-title-1',
    descriptionClass: SMALL_DESC,
  },
  {
    title: 'Interacción real',
    description:
      'El puntero, el teclado y el toque reaniman la silueta con un pulso de 420 ms.',
    meta: 'pulso / 420 ms',
    span: 'lg:col-span-5',
    titleClass: SMALL_TITLE,
    descriptionClass: SMALL_DESC,
  },
  {
    title: 'Movimiento reducido',
    description: 'Estado final fijo. Sin desplazamiento.',
    meta: 'motion',
    span: 'lg:col-span-3',
    titleClass: SMALL_TITLE,
    descriptionClass: SMALL_DESC,
  },
  {
    title: 'Trazabilidad abierta',
    description: 'UUID, autor, licencia y origen en cada ficha.',
    meta: 'UUID / licencia',
    span: 'lg:col-span-4',
    titleClass: SMALL_TITLE,
    descriptionClass: SMALL_DESC,
  },
]

function PulseButton({
  label,
  onActivate,
}: {
  label: string
  onActivate: () => void
}) {
  return (
    <button
      type="button"
      onClick={onActivate}
      aria-label={`${label}: activar el pulso del camaleón`}
      className="type-label inline-flex min-h-11 shrink-0 items-center text-ink-secondary underline decoration-[color:var(--hairline-strong)] underline-offset-4 transition-colors duration-150 ease-out-strong hover:text-mint hover:decoration-mint focus-visible:text-mint focus-visible:decoration-mint"
    >
      Activar pulso
    </button>
  )
}

function BenefitCell({
  index,
  benefit,
  onActivate,
  inView,
}: {
  index: number
  benefit: Benefit
  onActivate: () => void
  inView: boolean
}) {
  const handlePointerEnter = (event: ReactPointerEvent<HTMLElement>) => {
    if (event.pointerType === 'mouse') onActivate()
  }

  return (
    <article
      className={cn(
        'sc-reveal group relative flex h-full flex-col border-t border-[color:var(--hairline)] px-0 py-6',
        'transition-colors duration-200 ease-out-strong hover:bg-surface focus-within:bg-surface lg:border-t-0 lg:border-r lg:border-b lg:px-6 lg:py-4',
        benefit.span,
      )}
      data-inview={inView || undefined}
      style={{ '--sc-delay': `${(index + 1) * 36}ms` } as CSSProperties}
      onPointerEnter={handlePointerEnter}
      onFocus={onActivate}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-mint opacity-0 transition-opacity duration-200 ease-out-strong group-hover:opacity-100 group-focus-within:opacity-100"
      />

      <span className="type-meta text-ink-meta-text tnum">
        {String(index + 1).padStart(2, '0')}
      </span>

      <h3 className={cn('mt-3 text-ink', benefit.titleClass)}>{benefit.title}</h3>
      <p className={cn('measure-body', benefit.descriptionClass)}>{benefit.description}</p>

      <div className="mt-auto flex items-end justify-between gap-4 pt-3">
        <span className="type-meta text-ink-meta-text">{benefit.meta}</span>
        <PulseButton label={benefit.title} onActivate={onActivate} />
      </div>
    </article>
  )
}

export function BenefitsSection() {
  const [pulseKey, setPulseKey] = useState(0)
  const { ref: artRef, inView: artInView } = useInView<HTMLDivElement>()
  const { ref: bentoRef, inView: bentoInView } = useInView<HTMLDivElement>({
    threshold: 0.1,
    rootMargin: '0px 0px -8% 0px',
  })

  const triggerPulse = () => setPulseKey((key) => key + 1)

  const handlePlatePointerEnter = (event: ReactPointerEvent<HTMLElement>) => {
    if (event.pointerType === 'mouse') triggerPulse()
  }

  return (
    <section
      id="benefits"
      aria-labelledby="benefits-title"
      className="scene-benefits rule-bottom scroll-mt-28 py-16 lg:py-24 xl:py-32 md:scroll-mt-24"
    >
      <div className="container-page">
        <div className="grid-12 items-end">
          <div className="col-span-12 lg:col-span-7">
            <SectionHeading
              id="benefits-title"
              eyebrow="02 / Solución"
              title="Siluetas que se adaptan como un camaleón."
            />
          </div>
          <div className="col-span-12 lg:col-span-4 lg:col-start-9 lg:pb-2">
            <p className="type-body measure-desc text-ink-secondary">
              Ocho especies reales, tratadas como piezas editoriales. La anatomía permanece; la
              luz, el color y el movimiento se coreografían con Anime.js 5.
            </p>
          </div>
        </div>

        <div
          ref={bentoRef}
          className="rule-top-strong mt-8 grid grid-cols-1 lg:mt-16 lg:grid-cols-12 lg:grid-rows-[256px_256px_200px]"
        >
          <div
            role="group"
            aria-label="Espécimen 03: Chamaeleo chamaeleon"
            className="sc-reveal group relative flex h-full flex-col border-[color:var(--hairline)] py-6 transition-colors duration-200 ease-out-strong hover:bg-surface focus-within:bg-surface lg:col-span-4 lg:row-span-2 lg:border-r lg:border-b lg:pt-6 lg:pb-0"
            data-inview={bentoInView || undefined}
            onPointerEnter={handlePlatePointerEnter}
            onFocus={triggerPulse}
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-mint opacity-0 transition-opacity duration-200 ease-out-strong group-hover:opacity-100 group-focus-within:opacity-100"
            />

            <SpecimenStage
              label="Espécimen 03 / Chamaeleo chamaeleon"
              meta="Chamaeleonidae · Alex Slavenko / CC0 1.0"
              sourceUrl={CHAMELEON.sourceUrl}
              licenseUrl={CHAMELEON.license.url}
              figure="FIG. 03"
              className="flex-1"
            >
              <div ref={artRef}>
                <PhyloPicSilhouette
                  asset={CHAMELEON}
                  alt=""
                  tone="mint"
                  variant="duotone"
                  reveal={artInView}
                  pulseKey={pulseKey}
                  interactive
                  parallax={12}
                  stageClassName="aspect-[4/3]"
                />
              </div>
            </SpecimenStage>

            <div className="mt-1 flex items-end justify-between gap-4 pt-1">
              <span className="type-meta text-ink-meta-text">Pulso reactivo</span>
              <PulseButton label="Chamaeleo chamaeleon" onActivate={triggerPulse} />
            </div>
          </div>

          {BENEFITS.map((benefit, index) => (
            <BenefitCell
              key={benefit.title}
              index={index}
              benefit={benefit}
              onActivate={triggerPulse}
              inView={bentoInView}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
