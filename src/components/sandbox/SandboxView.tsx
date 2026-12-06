import { useState } from 'react'
import type { ReactNode } from 'react'
import { PHYLOPIC_ASSETS, PhyloPicSilhouette } from '../animals'
import type { SilhouetteTone } from '../animals'
import { GlowBorder, LiquidFill, MorphToLoader, Ripple, Shine } from '../effects'
import type { GlowColor, MorphStatus, RippleColor } from '../effects'
import { useInView } from '../../hooks/useInView'
import { cn } from '../../lib/cn'

const REPO_URL = 'https://github.com/IsaacA-Dev/ProwLab'

const COLOR_TOKENS = [
  { name: 'obsidian', hex: '#090B10', role: 'Fondo global' },
  { name: 'neon-mint', hex: '#00DC82', role: 'Trazos / foco' },
  { name: 'petrol-green', hex: '#0D3B2E', role: 'Superficies' },
  { name: 'ultraviolet', hex: '#A855F7', role: 'Acento / loader' },
  { name: 'pure-white', hex: '#FFFFFF', role: 'Texto principal' },
] as const

const TYPE_TOKENS = [
  {
    role: 'Display',
    family: 'Space Grotesk',
    sample: 'Espécimen 001',
    className: 'font-display text-3xl font-semibold tracking-[-0.04em]',
  },
  {
    role: 'Body',
    family: 'Inter',
    sample: 'Anatomía digital con movimiento preciso.',
    className: 'font-sans text-lg font-normal',
  },
  {
    role: 'Mono',
    family: 'JetBrains Mono',
    sample: "const scale = 'cyber'",
    className: 'font-mono text-sm font-medium text-neon-mint',
  },
] as const

const STATUS_LABEL: Record<MorphStatus, string> = {
  idle: 'idle',
  loading: 'loading',
  success: 'success',
}

const TONES: readonly SilhouetteTone[] = ['mint', 'ultraviolet', 'chrome']

function ScaleBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
      style={{
        maskImage: 'linear-gradient(to bottom, black 0%, black 58%, transparent 96%)',
        WebkitMaskImage: 'linear-gradient(to bottom, black 0%, black 58%, transparent 96%)',
      }}
    >
      <svg className="absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <pattern id="cyber-scales" width="96" height="48" patternUnits="userSpaceOnUse">
            <g fill="none" strokeWidth="1">
              <path
                d="M-24 0A24 24 0 0 0 24 0M24 0A24 24 0 0 0 72 0M72 0A24 24 0 0 0 120 0"
                stroke="#00dc82"
                strokeOpacity="0.06"
              />
              <path
                d="M0 24A24 24 0 0 0 48 24M48 24A24 24 0 0 0 96 24M96 24A24 24 0 0 0 144 24"
                stroke="#a855f7"
                strokeOpacity="0.035"
              />
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#cyber-scales)" />
      </svg>
      <div className="absolute -top-52 left-[3%] size-[38rem] rounded-full bg-neon-mint/[0.07] blur-[150px]" />
      <div className="absolute top-[32%] right-[-12%] size-[34rem] rounded-full bg-ultraviolet/[0.08] blur-[170px]" />
    </div>
  )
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
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="font-mono text-[9px] uppercase tracking-[0.28em] text-pure-white/45">
          {index} / {kicker}
        </p>
        <h2
          id={id}
          className="mt-3 font-display text-3xl font-medium tracking-[-0.035em] text-pure-white sm:text-4xl"
        >
          {title}
        </h2>
      </div>
      <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-pure-white/45">{meta}</p>
    </div>
  )
}

function EffectHeader({
  index,
  name,
  trigger,
  description,
}: {
  index: string
  name: string
  trigger: string
  description: string
}) {
  return (
    <>
      <div className="flex items-center justify-between gap-3">
        <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-neon-mint">
          {index}
        </span>
        <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-pure-white/45">
          {trigger}
        </span>
      </div>
      <h3 className="mt-5 font-display text-2xl font-medium tracking-[-0.03em] text-pure-white">
        {name}
      </h3>
      <p className="mt-2 text-sm leading-6 text-pure-white/50">{description}</p>
    </>
  )
}

function EffectCard({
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
    <article
      className={cn(
        'relative flex min-h-[23rem] flex-col overflow-hidden rounded-3xl border border-pure-white/10 bg-petrol-green/15 p-6',
        className,
      )}
    >
      <EffectHeader index={index} name={name} trigger={trigger} description={description} />
      <div className="mt-7 flex flex-1 items-center justify-center">{children}</div>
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
    <div className="flex flex-wrap items-center gap-2">
      <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-pure-white/45">
        {label}
      </span>
      <div
        role="group"
        aria-label={label}
        className="inline-flex rounded-full border border-pure-white/10 bg-obsidian/70 p-1"
      >
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            aria-pressed={value === option.value}
            onClick={() => onChange(option.value)}
            className={cn(
              'rounded-full px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.12em] transition-[background-color,color,scale] duration-150 ease-out-strong active:scale-[0.96]',
              value === option.value
                ? 'bg-pure-white text-obsidian'
                : 'text-pure-white/45 hover:text-pure-white',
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
      className={cn(
        'relative h-7 w-12 shrink-0 rounded-full border transition-[background-color,border-color,scale] duration-150 ease-out-strong active:scale-[0.97]',
        checked
          ? 'border-neon-mint/50 bg-neon-mint/20'
          : 'border-pure-white/15 bg-pure-white/5',
      )}
    >
      <span
        className={cn(
          'absolute top-1/2 size-5 -translate-y-1/2 rounded-full transition-[translate,background-color,box-shadow] duration-200 ease-out-strong',
          checked
            ? 'translate-x-[1.55rem] bg-neon-mint shadow-[0_0_12px_rgba(0,220,130,0.6)]'
            : 'translate-x-1 bg-pure-white/40',
        )}
      />
    </button>
  )
}

export function SandboxView() {
  const [glowColor, setGlowColor] = useState<GlowColor>('mint')
  const [shinePulse, setShinePulse] = useState(false)
  const [rippleColor, setRippleColor] = useState<RippleColor>('purple')
  const [morphStatus, setMorphStatus] = useState<MorphStatus>('idle')
  const [morphKey, setMorphKey] = useState(0)
  const { ref: galleryRef, inView } = useInView<HTMLDivElement>({
    threshold: 0.08,
    rootMargin: '0px 0px -8% 0px',
  })

  const resetMorph = () => {
    setMorphStatus('idle')
    setMorphKey((key) => key + 1)
  }

  return (
    <div className="relative isolate min-h-svh overflow-x-hidden bg-obsidian text-pure-white">
      <ScaleBackdrop />

      <a
        href="#effects"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-neon-mint focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-semibold focus:text-obsidian"
      >
        Saltar a los efectos
      </a>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <header className="flex flex-wrap items-center justify-between gap-5 border-b border-pure-white/10 py-6">
          <div className="flex items-center gap-3">
            <img
              src={`${import.meta.env.BASE_URL}favicon.svg`}
              width="40"
              height="40"
              alt=""
              className="size-10 rounded-xl shadow-[0_0_30px_-12px_rgba(0,220,130,0.9)] ring-1 ring-pure-white/10"
            />
            <div>
              <p className="font-display text-xl font-semibold tracking-[-0.03em]">ProwLab</p>
              <p className="font-mono text-[8px] uppercase tracking-[0.3em] text-pure-white/45">
                PhyloPic + effects sandbox
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="flex items-center gap-2 rounded-full border border-neon-mint/25 bg-neon-mint/[0.06] px-3 py-1.5 font-mono text-[8px] uppercase tracking-[0.16em] text-neon-mint">
              <span className="size-1.5 rounded-full bg-neon-mint shadow-[0_0_10px_#00dc82]" />
              Build 005 · PhyloPic
            </span>
            <a
              href={REPO_URL}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-pure-white/10 px-3 py-1.5 font-mono text-[8px] uppercase tracking-[0.16em] text-pure-white/45 transition-colors hover:border-pure-white/25 hover:text-pure-white"
            >
              GitHub ↗
            </a>
            <span className="rounded-full border border-ultraviolet/25 bg-ultraviolet/[0.07] px-3 py-1.5 font-mono text-[8px] uppercase tracking-[0.16em] text-ultraviolet">
              prow_ag
            </span>
          </div>
        </header>

        <main>
          <section
            aria-labelledby="sandbox-title"
            className="grid gap-12 border-b border-pure-white/10 py-16 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:py-24"
          >
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-neon-mint">
                // Design system + interaction lab
              </p>
              <h1
                id="sandbox-title"
                className="mt-5 font-display text-6xl leading-[0.9] font-semibold tracking-[-0.04em] text-balance sm:text-7xl lg:text-8xl"
              >
                Escama <span className="text-neon-mint">Cyber.</span>
              </h1>
              <p className="mt-6 max-w-xl text-base leading-7 text-pure-white/60 sm:text-lg sm:leading-8">
                Un sistema visual de piel sintética para ProwLab: obsidiana, neón y movimiento
                preciso. Ocho siluetas anatómicas de PhyloPic y cinco micro-interacciones.
                Cero píxeles rasterizados.
              </p>

              <div className="mt-8 flex flex-wrap gap-2">
                {[
                  '05 efectos en vivo',
                  '08 siluetas PhyloPic',
                  '100% SVG / CSS',
                  '0 rásters',
                ].map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-pure-white/10 bg-pure-white/[0.03] px-3 py-1.5 font-mono text-[8px] uppercase tracking-[0.14em] text-pure-white/45"
                  >
                    {item}
                  </span>
                ))}
              </div>

              <p className="mt-8 font-mono text-[10px] text-pure-white/45">
                signed_by <span className="ml-2 text-ultraviolet">prow_ag</span>
              </p>
            </div>

            <aside className="relative">
              <div className="relative overflow-hidden rounded-3xl border border-neon-mint/20 bg-obsidian/80 p-5 shadow-[0_30px_80px_-40px_rgba(0,220,130,0.45)] backdrop-blur-xl">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 200 200"
                  className="pointer-events-none absolute -top-14 -right-14 size-48 text-neon-mint/15"
                >
                  <circle cx="100" cy="100" r="74" fill="none" stroke="currentColor" strokeWidth="1" />
                  <circle cx="100" cy="100" r="48" fill="none" stroke="currentColor" strokeWidth="1" />
                  <path d="M100 4v192M4 100h192" fill="none" stroke="currentColor" strokeWidth="1" />
                </svg>

                <div className="relative flex items-center justify-between border-b border-pure-white/10 pb-4">
                  <div className="flex gap-1.5" aria-hidden="true">
                    <span className="size-2 rounded-full bg-ultraviolet/70" />
                    <span className="size-2 rounded-full bg-pure-white/25" />
                    <span className="size-2 rounded-full bg-neon-mint/70" />
                  </div>
                  <p className="font-mono text-[8px] uppercase tracking-[0.2em] text-pure-white/45">
                    system.spec
                  </p>
                </div>

                <dl className="relative mt-5 space-y-3 font-mono text-[10px]">
                  {[
                    ['theme', 'escama-cyber'],
                    ['runtime', 'anime.js v5'],
                    ['fauna', 'phylopic / local'],
                    ['policy', 'zero-raster'],
                    ['motion', 'reduced-safe'],
                  ].map(([key, value]) => (
                    <div key={key} className="flex items-center justify-between gap-4">
                      <dt className="text-pure-white/45">{key}</dt>
                      <dd className="text-pure-white/75">{value}</dd>
                    </div>
                  ))}
                </dl>

                <div className="relative mt-6 flex items-end justify-between border-t border-pure-white/10 pt-4">
                  <div>
                    <p className="font-mono text-[8px] uppercase tracking-[0.18em] text-pure-white/45">
                      build
                    </p>
                    <p className="mt-1 font-mono text-[10px] text-neon-mint">005 / phylopic</p>
                  </div>
                  <p className="font-display text-2xl font-medium tracking-[-0.03em] text-ultraviolet">
                    prow_ag
                  </p>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between rounded-2xl border border-pure-white/10 bg-petrol-green/20 px-4 py-3 font-mono text-[8px] uppercase tracking-[0.14em] text-pure-white/45">
                <span>Render</span>
                <span className="text-neon-mint">SVG / CSS / JS</span>
              </div>
            </aside>
          </section>

          <section aria-labelledby="tokens-title" className="border-b border-pure-white/10 py-14">
            <SectionIntro
              id="tokens-title"
              index="01"
              kicker="Tema"
              title="Tokens Escama Cyber"
              meta="Tailwind 4 · @theme"
            />

            <ul className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-5">
              {COLOR_TOKENS.map((token) => (
                <li
                  key={token.name}
                  className="overflow-hidden rounded-2xl border border-pure-white/10 bg-obsidian/60"
                >
                  <div
                    className="h-20 border-b border-pure-white/10"
                    style={{ backgroundColor: token.hex }}
                  />
                  <div className="p-4">
                    <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-pure-white">
                      {token.name}
                    </p>
                    <div className="mt-2 flex items-center justify-between gap-2 font-mono text-[8px] text-pure-white/45">
                      <span>{token.hex}</span>
                      <span>{token.role}</span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-3 grid gap-3 md:grid-cols-3">
              {TYPE_TOKENS.map((token) => (
                <div
                  key={token.role}
                  className="min-w-0 overflow-hidden rounded-2xl border border-pure-white/10 bg-petrol-green/15 p-5"
                >
                  <div className="flex items-center justify-between gap-3 font-mono text-[8px] uppercase tracking-[0.14em]">
                    <span className="text-neon-mint">{token.role}</span>
                    <span className="text-pure-white/45">{token.family}</span>
                  </div>
                  <p className={cn('mt-5 truncate text-pure-white', token.className)}>
                    {token.sample}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section id="effects" aria-labelledby="effects-title" className="scroll-mt-8 py-14">
            <SectionIntro
              id="effects-title"
              index="02"
              kicker="Effect rack"
              title="Cinco efectos en vivo"
              meta="Hover · click · focus"
            />

            <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-6">
              <EffectCard
                index="01"
                name="Liquid Fill"
                trigger="Hover / focus"
                description="Dos crestas senoidales desfasadas suben con una curva orgánica de 520 ms. El cuerpo violeta profundo conserva el texto en contraste AA."
                className="xl:col-span-2"
              >
                <div className="flex w-full flex-col items-center gap-4 rounded-2xl border border-dashed border-pure-white/10 bg-obsidian/40 px-4 py-10">
                  <LiquidFill className="w-full max-w-xs">Iniciar inmersión</LiquidFill>
                  <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-pure-white/45">
                    hover · focus · release
                  </p>
                </div>
              </EffectCard>

              <GlowBorder glowColor={glowColor} className="min-h-[23rem] xl:col-span-2">
                <div className="flex h-full min-h-[23rem] flex-col p-6">
                  <EffectHeader
                    index="02"
                    name="Glow Border"
                    trigger="Pointer move"
                    description="El borde de 1px y el aura siguen el cursor con interpolación rAF. En táctil, el glow queda centrado y visible."
                  />
                  <div className="mt-auto flex flex-col gap-3 pt-8">
                    <SegmentedControl
                      label="Glow"
                      value={glowColor}
                      onChange={setGlowColor}
                      options={[
                        { label: 'Mint', value: 'mint' },
                        { label: 'Purple', value: 'purple' },
                      ]}
                    />
                    <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-pure-white/40">
                      --mouse-x / --mouse-y
                    </p>
                  </div>
                </div>
              </GlowBorder>

              <EffectCard
                index="03"
                name="Shine"
                trigger="Hover / pulse"
                description="Un haz estrecho de 18% con blur contenido y mezcla screen cruza la superficie en 0.62 s. El pulso automático descansa entre barridos."
                className="xl:col-span-2"
              >
                <div className="w-full">
                  <Shine autoPulse={shinePulse} className="w-full bg-obsidian/50">
                    <div className="flex items-center justify-between gap-4 p-5">
                      <div>
                        <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-neon-mint">
                          Sweep surface
                        </p>
                        <p className="mt-2 font-display text-xl font-medium tracking-[-0.02em]">
                          Pasa el cursor
                        </p>
                      </div>
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        className="size-5 text-pure-white/45"
                        fill="none"
                      >
                        <path
                          d="M5 12h14M13 6l6 6-6 6"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                  </Shine>

                  <div className="mt-4 flex items-center justify-between gap-3">
                    <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-pure-white/45">
                      Pulso automático
                    </span>
                    <Switch
                      checked={shinePulse}
                      onChange={setShinePulse}
                      label="Activar pulso automático de Shine"
                    />
                  </div>
                </div>
              </EffectCard>

              <EffectCard
                index="04"
                name="Ripple"
                trigger="Click / keyboard"
                description="Relleno radial y aro fino desde el punto exacto del clic. Se expande en 520 ms, se desvanece sin cortes y se elimina del DOM."
                className="xl:col-span-3"
              >
                <div className="flex w-full flex-col items-center gap-5">
                  <Ripple rippleColor={rippleColor} className="max-w-sm">
                    Haz clic en cualquier punto
                  </Ripple>
                  <SegmentedControl
                    label="Ripple"
                    value={rippleColor}
                    onChange={setRippleColor}
                    options={[
                      { label: 'Purple', value: 'purple' },
                      { label: 'Mint', value: 'mint' },
                    ]}
                  />
                </div>
              </EffectCard>

              <EffectCard
                index="05"
                name="Morph to Loader"
                trigger="Click"
                description="El botón se contrae a 56px, carga 1.2 s y se expande a una píldora de éxito centrada. El wrapper reserva altura: cero CLS."
                className="xl:col-span-3"
              >
                <div className="flex w-full flex-col items-center gap-5">
                  <MorphToLoader
                    key={morphKey}
                    successLabel="Listo para explorar"
                    onStatusChange={setMorphStatus}
                  >
                    Procesar espécimen
                  </MorphToLoader>

                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-pure-white/45">
                      estado
                    </span>
                    <span
                      className={cn(
                        'rounded-full border px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.14em]',
                        morphStatus === 'success'
                          ? 'border-neon-mint/30 bg-neon-mint/10 text-neon-mint'
                          : morphStatus === 'loading'
                            ? 'border-ultraviolet/30 bg-ultraviolet/10 text-ultraviolet'
                            : 'border-pure-white/10 bg-pure-white/[0.03] text-pure-white/40',
                      )}
                    >
                      {STATUS_LABEL[morphStatus]}
                    </span>
                    <button
                      type="button"
                      onClick={resetMorph}
                      className="rounded-full border border-pure-white/10 px-3 py-1.5 font-mono text-[8px] uppercase tracking-[0.14em] text-pure-white/45 transition-[color,border-color,scale] duration-150 ease-out-strong hover:border-pure-white/25 hover:text-pure-white active:scale-[0.97]"
                    >
                      Reset
                    </button>
                  </div>

                  <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-pure-white/40">
                    success → click para reiniciar
                  </p>
                </div>
              </EffectCard>
            </div>
          </section>

          <section
            id="fauna"
            aria-labelledby="fauna-title"
            className="scroll-mt-8 border-t border-pure-white/10 py-14"
          >
            <SectionIntro
              id="fauna-title"
              index="03"
              kicker="PhyloPic fauna"
              title="Ocho siluetas anatómicas"
              meta="CC0 / CC BY · SVGO"
            />

            <div className="mt-4 flex flex-wrap gap-2">
              {['vectorFile · SVG', '08 especies', '08 autores', '0 rásters'].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-pure-white/10 bg-pure-white/[0.03] px-3 py-1.5 font-mono text-[8px] uppercase tracking-[0.14em] text-pure-white/45"
                >
                  {item}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-mono text-[8px] uppercase tracking-[0.2em] text-neon-mint">
                  Galería completa
                </p>
                <h3 className="mt-2 font-display text-2xl font-medium tracking-[-0.03em]">
                  Anatomía real, dirección de arte propia
                </h3>
              </div>
              <p className="max-w-md text-xs leading-5 text-pure-white/45">
                Cada SVG se descargó desde <span className="text-pure-white/70">vectorFile</span>,
                se optimizó con SVGO y se registró con UUID, atribución, licencia y URL de
                origen.
              </p>
            </div>

            <div
              ref={galleryRef}
              className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
            >
              {PHYLOPIC_ASSETS.map((asset, index) => (
                <Shine
                  key={asset.slug}
                  className="h-full bg-petrol-green/10"
                >
                  <article className="group flex h-full flex-col p-4">
                    <div className="flex items-center justify-between gap-2 font-mono text-[8px] uppercase tracking-[0.14em]">
                      <span className="text-neon-mint">
                        PHYLO / {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="text-pure-white/40">SVG local</span>
                    </div>

                    <div className="mt-4 flex items-baseline justify-between gap-2">
                      <h4 className="font-display text-lg font-medium tracking-[-0.02em]">
                        {asset.commonName}
                      </h4>
                      <span className="font-mono text-[8px] uppercase tracking-[0.12em] text-pure-white/25">
                        {asset.license.name}
                      </span>
                    </div>
                    <p className="mt-0.5 font-mono text-[9px] text-pure-white/40 italic">
                      {asset.scientificName}
                    </p>

                    <PhyloPicSilhouette
                      asset={asset}
                      alt=""
                      tone={TONES[index % TONES.length]}
                      reveal={inView}
                      revealDelay={index * 42 + (index % 2) * 16}
                      interactive
                      showAttribution
                      className="mt-3 flex-1"
                      stageClassName="aspect-[5/3]"
                    />
                  </article>
                </Shine>
              ))}
            </div>

            <p className="mt-4 font-mono text-[8px] uppercase tracking-[0.14em] text-pure-white/40">
              Atribución y licencia enlazadas bajo cada silueta · PhyloPic API v2 ·{' '}
              <a
                href="https://www.phylopic.org/"
                target="_blank"
                rel="noreferrer"
                className="text-neon-mint/70 transition-colors hover:text-neon-mint"
              >
                phylopic.org ↗
              </a>
            </p>
          </section>
        </main>

        <footer className="flex flex-col justify-between gap-3 border-t border-pure-white/10 py-8 font-mono text-[8px] uppercase tracking-[0.16em] text-pure-white/45 sm:flex-row">
          <p>ProwLab · PhyloPic Sandbox · Build 005</p>
          <p>
            Signed by <span className="text-ultraviolet">prow_ag</span> · 0 rásters
          </p>
        </footer>
      </div>
    </div>
  )
}
