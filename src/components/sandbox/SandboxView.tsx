import { useState } from 'react'
import type { ReactNode } from 'react'
import { PHYLOPIC_ASSETS, PhyloPicSilhouette } from '../animals'
import { GlowBorder, LiquidFill, MorphToLoader, Ripple, Shine } from '../effects'
import type { GlowColor, MorphStatus, RippleColor } from '../effects'
import { cn } from '../../lib/cn'

const REPO_URL = 'https://github.com/IsaacA-Dev/ProwLab'

const COLOR_TOKENS = [
  { name: 'obsidian', hex: '#090B10', role: 'Fondo global' },
  { name: 'surface', hex: '#0E1218', role: 'Superficie de fila' },
  { name: 'petrol', hex: '#0D3B2E', role: 'Campo de espécimen' },
  { name: 'mint', hex: '#00DC82', role: 'Foco / éxito' },
  { name: 'violet', hex: '#A855F7', role: 'Fluido / carga' },
] as const

const TYPE_TOKENS = [
  {
    role: 'Display',
    family: 'Space Grotesk Variable',
    sample: 'Espécimen 004',
    className: 'type-display-3 text-ink',
  },
  {
    role: 'Cuerpo',
    family: 'Inter Variable',
    sample: 'Anatomía real sobre una retícula editorial.',
    className: 'type-body text-ink-secondary',
  },
  {
    role: 'Técnica',
    family: 'JetBrains Mono Variable',
    sample: 'Gekko gecko / CC0 1.0',
    className: 'type-mono text-[11px] text-ink-secondary',
  },
] as const

const SPEC_SHEET = [
  ['theme', '85 / 12 / 3'],
  ['runtime', 'React 19 · Vite 8'],
  ['fauna', 'PhyloPic / SVG local'],
  ['policy', '0 rásters'],
  ['motion', 'Anime.js 5 / reduced-safe'],
] as const

const STATUS_LABEL: Record<MorphStatus, string> = {
  idle: 'en reposo',
  loading: 'procesando',
  success: 'completado',
}

function SectionIntro({
  id,
  index,
  kicker,
  title,
  meta,
}: {
  id: string
  index: string
  kicker: string
  title: string
  meta: string
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[color:var(--hairline)] pb-4">
      <div>
        <p className="type-label text-ink-meta-text">
          {index} / {kicker}
        </p>
        <h2 id={id} className="type-title-1 mt-2 text-ink">
          {title}
        </h2>
      </div>
      <p className="type-meta text-ink-meta-text">{meta}</p>
    </div>
  )
}

function EffectBlock({
  index,
  name,
  trigger,
  description,
  className,
  children,
}: {
  index: string
  name: string
  trigger: string
  description: string
  className?: string
  children: ReactNode
}) {
  return (
    <article className={cn('flex min-h-[22rem] flex-col bg-surface p-6', className)}>
      <div className="flex items-center justify-between gap-3 border-b border-[color:var(--hairline)] pb-3">
        <span className="type-label text-mint">{index}</span>
        <span className="type-meta text-ink-meta-text">{trigger}</span>
      </div>
      <h3 className="type-title-2 mt-5 text-ink">{name}</h3>
      <p className="type-small mt-2 text-ink-secondary">{description}</p>
      <div className="mt-6 flex flex-1 items-center">{children}</div>
    </article>
  )
}

function SegmentedControl<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string
  value: T
  options: readonly { label: string; value: T }[]
  onChange: (value: T) => void
}) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <span className="type-meta text-ink-meta-text">{label}</span>
      <div
        role="group"
        aria-label={label}
        className="inline-flex rounded-xs border border-[color:var(--hairline)] bg-obsidian p-0.5"
      >
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            aria-pressed={value === option.value}
            onClick={() => onChange(option.value)}
            className={cn(
              'min-h-11 rounded-xs px-3 font-mono text-[11px] uppercase tracking-[0.12em] transition-[background-color,color] duration-150 ease-out-strong',
              value === option.value
                ? 'bg-ink text-obsidian'
                : 'text-ink-secondary hover:text-ink',
            )}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  )
}

function Switch({
  checked,
  onChange,
  label,
}: {
  checked: boolean
  onChange: (checked: boolean) => void
  label: string
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className="relative inline-flex h-11 w-12 shrink-0 items-center justify-center active:scale-[0.97]"
    >
      <span
        className={cn(
          'relative block h-7 w-12 rounded-full border transition-[background-color,border-color] duration-150 ease-out-strong',
          checked
            ? 'border-mint/60 bg-mint/20'
            : 'border-[color:var(--hairline-strong)] bg-white/[0.03]',
        )}
      >
        <span
          className={cn(
            'absolute top-1/2 size-5 -translate-y-1/2 rounded-full transition-[translate,background-color] duration-200 ease-out-strong',
            checked ? 'translate-x-[1.55rem] bg-mint' : 'translate-x-1 bg-ink-meta-text',
          )}
        />
      </span>
    </button>
  )
}

/**
 * Banco de pruebas · hoja de especificaciones del sistema.
 *
 * Tokens, estados y demos viven sobre reglas de 1 px y superficies mates. No
 * hay blur, sombras, píldoras ni semáforos: los cinco efectos se leen como
 * instrumentos, no como tarjetas de feria.
 */
export function SandboxView() {
  const [glowColor, setGlowColor] = useState<GlowColor>('purple')
  const [shinePulse, setShinePulse] = useState(false)
  const [rippleColor, setRippleColor] = useState<RippleColor>('purple')
  const [morphStatus, setMorphStatus] = useState<MorphStatus>('idle')
  const [morphKey, setMorphKey] = useState(0)

  const resetMorph = () => {
    setMorphStatus('idle')
    setMorphKey((key) => key + 1)
  }

  return (
    <div className="relative min-h-svh w-full bg-obsidian text-ink">
      <a
        href="#effects"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:inline-flex focus:min-h-11 focus:items-center focus:rounded-xs focus:bg-mint focus:px-3 focus:py-2 focus:font-mono focus:text-xs focus:font-semibold focus:text-obsidian focus-visible:outline-obsidian"
      >
        Saltar a los efectos
      </a>

      <header className="border-b border-[color:var(--hairline)]">
        <div className="editorial-container flex h-14 items-center justify-between gap-4 md:h-[72px] xl:pr-24">
          <div className="flex min-w-0 items-center gap-3">
            <img
              src={`${import.meta.env.BASE_URL}favicon.svg`}
              width="24"
              height="24"
              alt=""
              className="size-6 shrink-0"
            />
            <p className="shrink-0 font-display text-lg font-semibold tracking-[-0.03em] text-ink">
              ProwLab
            </p>
            <span aria-hidden="true" className="h-4 w-px shrink-0 bg-[color:var(--hairline)]" />
            <p className="type-meta min-w-0 truncate text-ink-meta-text">
              Sandbox / banco de pruebas
            </p>
          </div>

          <div className="hidden shrink-0 items-center gap-6 sm:flex">
            <p className="type-meta text-ink-meta-text">Edición 005 / 2026</p>
            <a
              href={REPO_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center gap-1 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-secondary transition-colors hover:text-mint"
            >
              GitHub
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </header>

      <main>
        <section
          aria-labelledby="sandbox-title"
          className="border-b border-[color:var(--hairline)] py-12 lg:py-16"
        >
          <div className="editorial-container grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-6">
            <div className="lg:col-span-7">
              <p className="type-label text-ink-meta-text">Laboratorio de interacciones</p>
              <h1
                id="sandbox-title"
                className="type-display-2 mt-4 max-w-[16ch] text-ink text-balance"
              >
                Banco de pruebas
              </h1>
              <p className="type-lead mt-6 text-ink-secondary">
                Cinco micro-interacciones y ocho siluetas anatómicas de PhyloPic.
                Estados, medidas y licencias sobre una superficie de instrumento.
              </p>
              <p className="type-meta mt-6 text-ink-meta-text">
                Edición 005 / 2026 · build 005 · 0 rásters
              </p>
            </div>

            <aside className="lg:col-span-5 lg:col-start-8">
              <dl className="m-0 border-t border-[color:var(--hairline-strong)]">
                {SPEC_SHEET.map(([key, value]) => (
                  <div
                    key={key}
                    className="grid grid-cols-[5.5rem_minmax(0,1fr)] items-baseline gap-4 border-b border-[color:var(--hairline)] py-3"
                  >
                    <dt className="type-meta text-ink-meta-text">{key}</dt>
                    <dd className="type-mono text-xs text-ink-secondary">{value}</dd>
                  </div>
                ))}
              </dl>
            </aside>
          </div>
        </section>

        <section
          aria-labelledby="tokens-title"
          className="border-b border-[color:var(--hairline)] py-12 lg:py-16"
        >
          <div className="editorial-container">
            <SectionIntro
              id="tokens-title"
              index="01"
              kicker="Tema"
              title="Tokens"
              meta="85 / 12 / 3 · reglas de 1 px"
            />

            <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-12">
              <div>
                <table className="w-full border-collapse text-left">
                  <caption className="sr-only">Colores del sistema</caption>
                  <thead>
                    <tr className="border-b border-[color:var(--hairline)]">
                      <th scope="col" className="type-label py-2 font-medium text-ink-meta-text">
                        Color
                      </th>
                      <th scope="col" className="type-label py-2 font-medium text-ink-meta-text">
                        Hex
                      </th>
                      <th scope="col" className="type-label py-2 font-medium text-ink-meta-text">
                        Uso
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {COLOR_TOKENS.map((token) => (
                      <tr key={token.name} className="border-b border-[color:var(--hairline)]">
                        <td className="py-3">
                          <span className="flex items-center gap-3">
                            <span
                              aria-hidden="true"
                              className="size-6 shrink-0 border border-[color:var(--hairline)]"
                              style={{ backgroundColor: token.hex }}
                            />
                            <span className="type-mono text-xs text-ink-secondary">
                              {token.name}
                            </span>
                          </span>
                        </td>
                        <td className="type-mono py-3 text-xs text-ink-secondary">
                          {token.hex}
                        </td>
                        <td className="type-meta py-3 text-ink-meta-text">{token.role}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="border-t border-[color:var(--hairline-strong)]">
                {TYPE_TOKENS.map((token) => (
                  <div
                    key={token.role}
                    className="border-b border-[color:var(--hairline)] py-4"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <p className="type-label text-ink-meta-text">{token.role}</p>
                      <p className="type-meta text-ink-meta-text">{token.family}</p>
                    </div>
                    <p className={cn('mt-3', token.className)}>{token.sample}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section
          id="effects"
          aria-labelledby="effects-title"
          className="scroll-mt-8 border-b border-[color:var(--hairline)] py-12 lg:py-16"
        >
          <div className="editorial-container">
            <SectionIntro
              id="effects-title"
              index="02"
              kicker="Effect rack"
              title="Cinco efectos"
              meta="hover · clic · foco"
            />

            <div className="mt-8 grid gap-px border-y border-[color:var(--hairline)] bg-[color:var(--hairline)] md:grid-cols-2">
              <EffectBlock
                index="01"
                name="Liquid Fill"
                trigger="Hover / focus"
                description="Dos crestas senoidales desfasadas ascienden en 520 ms y salen en 380 ms. El texto se mantiene en tinta y la cresta dibuja un trazo violeta de 1 px."
              >
                <div className="flex w-full flex-col items-center gap-3 border border-[color:var(--hairline)] bg-obsidian px-4 py-8">
                  <LiquidFill className="w-full max-w-xs">Explorar el catálogo</LiquidFill>
                  <p className="type-meta text-ink-meta-text">
                    Subida 520 ms · salida 380 ms
                  </p>
                </div>
              </EffectBlock>

              <EffectBlock
                index="02"
                name="Glow Border"
                trigger="Pointer move"
                description="El hairline en reposo y un aura de 240 px al 6% que sigue al puntero. En táctil o reduced motion no se crea ningún frame."
              >
                <GlowBorder glowColor={glowColor} className="w-full p-4">
                  <p className="type-label text-ink-meta-text">Fila de prueba</p>
                  <p className="type-body mt-3 text-ink-secondary">
                    Mueve el puntero sobre la fila. El aura de 240 px vive solo en la
                    interacción.
                  </p>
                  <div className="mt-6">
                    <SegmentedControl
                      label="Aura"
                      value={glowColor}
                      onChange={setGlowColor}
                      options={[
                        { label: 'Mint', value: 'mint' },
                        { label: 'Violeta', value: 'purple' },
                      ]}
                    />
                  </div>
                </GlowBorder>
              </EffectBlock>

              <EffectBlock
                index="03"
                name="Shine"
                trigger="Hover / pulse"
                description="Un haz de 18% cruza la superficie en 620 ms y se apaga al terminar. El pulso automático solo existe en este banco de pruebas."
              >
                <div className="w-full">
                  <Shine autoPulse={shinePulse} className="w-full">
                    <div className="border border-[color:var(--hairline)] bg-obsidian p-5">
                      <p className="type-label text-ink-meta-text">Superficie de barrido</p>
                      <p className="type-title-2 mt-2 text-ink">Pasa el cursor</p>
                      <p className="type-meta mt-2 text-ink-meta-text">
                        Haz de 18% · 620 ms · un barrido
                      </p>
                    </div>
                  </Shine>

                  <div className="mt-4 flex items-center justify-between gap-4">
                    <span className="type-meta text-ink-meta-text">Pulso automático</span>
                    <Switch
                      checked={shinePulse}
                      onChange={setShinePulse}
                      label="Activar pulso automático de Shine"
                    />
                  </div>
                </div>
              </EffectBlock>

              <EffectBlock
                index="04"
                name="Ripple"
                trigger="Clic / teclado"
                description="Relleno radial del 18% máximo y aro de 1 px desde el punto exacto. La capa se recorta y los nodos se eliminan al terminar."
              >
                <div className="flex w-full flex-col items-center gap-4">
                  <Ripple rippleColor={rippleColor} className="w-full max-w-sm">
                    Haz clic en cualquier punto
                  </Ripple>
                  <SegmentedControl
                    label="Onda"
                    value={rippleColor}
                    onChange={setRippleColor}
                    options={[
                      { label: 'Mint', value: 'mint' },
                      { label: 'Violeta', value: 'purple' },
                    ]}
                  />
                </div>
              </EffectBlock>

              <EffectBlock
                index="05"
                name="Morph to Loader"
                trigger="Clic"
                description="El botón se contrae a 56 px, carga 1.2 s y resuelve en una píldora de éxito. El wrapper reserva 56 px y el panel del cierre 144 px: cero CLS."
                className="md:col-span-2"
              >
                <div className="flex w-full flex-col items-center gap-4">
                  <MorphToLoader
                    key={morphKey}
                    successLabel="Listo para explorar"
                    onStatusChange={setMorphStatus}
                  >
                    Procesar espécimen
                  </MorphToLoader>

                  <div className="flex flex-wrap items-center justify-center gap-4">
                    <p className="type-meta text-ink-meta-text">
                      estado <span className="text-ink">{STATUS_LABEL[morphStatus]}</span>
                    </p>
                    <button
                      type="button"
                      onClick={resetMorph}
                      className="inline-flex min-h-11 items-center rounded-xs border border-[color:var(--hairline-strong)] px-3 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-secondary transition-colors hover:text-ink"
                    >
                      Reiniciar
                    </button>
                  </div>

                  <p className="type-meta text-ink-meta-text">
                    El botón no se mueve; el wrapper mantiene la altura.
                  </p>
                </div>
              </EffectBlock>
            </div>
          </div>
        </section>

        <section
          id="fauna"
          aria-labelledby="fauna-title"
          className="scroll-mt-8 py-12 lg:py-16"
        >
          <div className="editorial-container">
            <SectionIntro
              id="fauna-title"
              index="03"
              kicker="PhyloPic"
              title="Ocho siluetas anatómicas"
              meta="CC0 1.0 / CC BY 4.0"
            />

            <ul className="catalog-rows mt-8">
              {PHYLOPIC_ASSETS.map((asset, index) => (
                <li
                  key={asset.slug}
                  className="grid grid-cols-[2rem_3.5rem_minmax(0,1fr)] items-center gap-x-4 gap-y-2 py-3 sm:grid-cols-[2rem_4rem_minmax(0,1.4fr)_minmax(0,0.8fr)_minmax(0,0.8fr)_minmax(0,0.6fr)]"
                >
                  <span className="type-meta text-ink-meta-text">
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  <PhyloPicSilhouette
                    asset={asset}
                    alt=""
                    tone="chrome"
                    variant="duotone"
                    revealDelay={index * 30}
                    stageClassName="aspect-[5/4] w-14"
                  />

                  <div className="min-w-0">
                    <a
                      href={asset.sourceUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="scientific-name inline-flex min-h-11 items-center transition-colors hover:text-ink"
                    >
                      {asset.scientificName}
                    </a>
                    <p className="type-meta text-ink-meta-text">{asset.commonName}</p>
                  </div>

                  <p className="type-meta col-start-3 text-ink-meta-text sm:col-start-auto">
                    {asset.attribution}
                  </p>
                  <a
                    href={asset.license.url}
                    target="_blank"
                    rel="noreferrer"
                    className="type-meta col-start-3 inline-flex min-h-11 items-center text-ink-secondary underline decoration-[color:var(--hairline-strong)] decoration-1 underline-offset-4 transition-colors hover:text-mint sm:col-start-auto"
                  >
                    {asset.license.name}
                  </a>
                  <a
                    href={asset.sourceUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="type-meta col-start-3 inline-flex min-h-11 items-center text-ink-secondary transition-colors hover:text-mint sm:col-start-auto"
                  >
                    Origen
                    <span aria-hidden="true" className="ml-1">
                      ↗
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            <p className="type-meta mt-4 text-ink-meta-text">
              Atribución, licencia y origen enlazados en cada fila ·{' '}
              <a
                href="https://www.phylopic.org/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center text-ink-secondary transition-colors hover:text-mint"
              >
                phylopic.org
                <span aria-hidden="true" className="ml-1">
                  ↗
                </span>
              </a>
            </p>
          </div>
        </section>
      </main>

      <footer className="border-t border-[color:var(--hairline)] py-8">
        <div className="editorial-container flex flex-col justify-between gap-3 font-mono text-[11px] leading-[1.45] text-ink-meta-text sm:flex-row">
          <p>ProwLab / Sandbox / 0 rásters</p>
          <p>React 19 · Tailwind 4 · Anime.js 5</p>
        </div>
      </footer>
    </div>
  )
}
