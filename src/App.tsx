import { useState } from 'react'
import type { ReactNode } from 'react'
import {
  ChameleonLowPoly,
  GeckoLineArt,
  PHYLOPIC_ASSETS,
  PhyloPicSilhouette,
  SeaTurtleLowPoly,
  TortoiseLineArt,
  ViperLineArt,
} from './components/animals'
import {
  GlowBorder,
  LiquidFill,
  MorphToLoader,
  Ripple,
  Shine,
} from './components/effects'
import type { GlowColor, MorphStatus, RippleColor } from './components/effects'
import { cn } from './lib/cn'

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
        'relative flex min-h-[21rem] flex-col overflow-hidden rounded-3xl border border-pure-white/10 bg-petrol-green/15 p-6',
        className,
      )}
    >
      <EffectHeader index={index} name={name} trigger={trigger} description={description} />
      <div className="mt-6 flex flex-1 items-center justify-center">{children}</div>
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
              'rounded-full px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.12em] transition-colors duration-200',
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
        'relative h-7 w-12 shrink-0 rounded-full border transition-colors duration-200',
        checked
          ? 'border-neon-mint/50 bg-neon-mint/20'
          : 'border-pure-white/15 bg-pure-white/5',
      )}
    >
      <span
        className={cn(
          'absolute top-1/2 size-5 -translate-y-1/2 rounded-full transition-all duration-200',
          checked
            ? 'translate-x-[1.55rem] bg-neon-mint shadow-[0_0_12px_rgba(0,220,130,0.6)]'
            : 'translate-x-1 bg-pure-white/40',
        )}
      />
    </button>
  )
}

function TriggerButton({
  children,
  onClick,
  tone = 'mint',
}: {
  children: ReactNode
  onClick: () => void
  tone?: 'mint' | 'purple'
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'inline-flex min-h-10 items-center justify-center gap-2 rounded-full border px-4 py-2 font-mono text-[8px] uppercase tracking-[0.14em] transition-colors duration-200',
        tone === 'purple'
          ? 'border-ultraviolet/25 bg-ultraviolet/[0.06] text-ultraviolet hover:border-ultraviolet/60 hover:bg-ultraviolet/15'
          : 'border-neon-mint/25 bg-neon-mint/[0.05] text-neon-mint hover:border-neon-mint/60 hover:bg-neon-mint/15',
      )}
    >
      {children}
      <svg aria-hidden="true" viewBox="0 0 16 16" className="size-3" fill="none">
        <path
          d="M3 8h10M9 4l4 4-4 4"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  )
}

function FaunaCard({
  index,
  name,
  scientificName,
  technique,
  description,
  className,
  children,
  footer,
}: {
  index: string
  name: string
  scientificName: string
  technique: string
  description: string
  className?: string
  children: ReactNode
  footer: ReactNode
}) {
  return (
    <article
      className={cn(
        'group relative flex min-h-[30rem] flex-col overflow-hidden rounded-3xl border border-pure-white/10 bg-petrol-green/15 p-5',
        className,
      )}
    >
      <div className="flex items-center justify-between gap-3 font-mono text-[8px] uppercase tracking-[0.16em]">
        <span className="text-neon-mint">{index}</span>
        <span className="text-pure-white/45">{technique}</span>
      </div>

      <div className="relative mt-4 flex min-h-64 flex-1 items-center justify-center overflow-hidden rounded-2xl border border-pure-white/10 bg-obsidian/55 p-4">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 48%, rgba(0, 220, 130, 0.09), transparent 65%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-8 bottom-0 h-px bg-gradient-to-r from-transparent via-neon-mint/35 to-transparent"
        />
        <div className="relative w-full">{children}</div>
      </div>

      <div className="mt-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="font-display text-2xl font-medium tracking-[-0.03em] text-pure-white">
            {name}
          </h3>
          <p className="font-mono text-[9px] tracking-[-0.02em] text-pure-white/40 italic">
            {scientificName}
          </p>
        </div>
        <p className="mt-2 text-xs leading-5 text-pure-white/50">{description}</p>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">{footer}</div>
    </article>
  )
}

function PlateControl({
  active,
  onChange,
  count,
}: {
  active: number
  onChange: (index: number) => void
  count: number
}) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-pure-white/45">
        Placa {String(active + 1).padStart(2, '0')}
      </span>
      <div
        role="group"
        aria-label="Seleccionar placa del caparazón"
        className="inline-flex flex-wrap gap-1 rounded-full border border-pure-white/10 bg-obsidian/60 p-1"
      >
        {Array.from({ length: count }, (_, index) => (
          <button
            key={index}
            type="button"
            aria-pressed={active === index}
            aria-label={`Iluminar placa ${index + 1}`}
            onClick={() => onChange(index)}
            className={cn(
              'size-7 rounded-full font-mono text-[8px] transition-colors duration-200',
              active === index
                ? 'bg-neon-mint text-obsidian'
                : 'text-pure-white/45 hover:text-pure-white',
            )}
          >
            {String(index + 1).padStart(2, '0')}
          </button>
        ))}
      </div>
    </div>
  )
}

function App() {
  const [glowColor, setGlowColor] = useState<GlowColor>('mint')
  const [shinePulse, setShinePulse] = useState(false)
  const [rippleColor, setRippleColor] = useState<RippleColor>('purple')
  const [morphStatus, setMorphStatus] = useState<MorphStatus>('idle')
  const [morphKey, setMorphKey] = useState(0)
  const [turtleAssemblyKey, setTurtleAssemblyKey] = useState(0)
  const [chameleonCamouflageKey, setChameleonCamouflageKey] = useState(0)
  const [viperDrawKey, setViperDrawKey] = useState(0)
  const [geckoDrawKey, setGeckoDrawKey] = useState(0)
  const [geckoPulseKey, setGeckoPulseKey] = useState(0)
  const [activePlate, setActivePlate] = useState(0)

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
              className="size-10 rounded-xl ring-1 ring-pure-white/10 shadow-[0_0_30px_-12px_rgba(0,220,130,0.9)]"
            />
            <div>
              <p className="font-display text-xl font-semibold tracking-[-0.03em]">ProwLab</p>
              <p className="font-mono text-[8px] uppercase tracking-[0.3em] text-pure-white/45">
                Fauna + effects sandbox
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="flex items-center gap-2 rounded-full border border-neon-mint/25 bg-neon-mint/[0.06] px-3 py-1.5 font-mono text-[8px] uppercase tracking-[0.16em] text-neon-mint">
              <span className="size-1.5 rounded-full bg-neon-mint shadow-[0_0_10px_#00dc82]" />
              Paso 03 · fauna live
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
                className="mt-5 font-display text-6xl leading-[0.9] font-semibold tracking-[-0.06em] text-balance sm:text-7xl lg:text-8xl"
              >
                Escama{' '}
                <br />
                <span className="bg-gradient-to-r from-neon-mint via-pure-white to-ultraviolet bg-clip-text text-transparent">
                  Cyber.
                </span>
              </h1>
              <p className="mt-6 max-w-xl text-base leading-7 text-pure-white/60 sm:text-lg sm:leading-8">
                Un sistema visual de piel sintética para ProwLab: obsidiana, neón y movimiento
                preciso. Cinco micro-interacciones y un bestiario de reptiles construido
                enteramente con geometría vectorial. Cero píxeles rasterizados.
              </p>

              <div className="mt-8 flex flex-wrap gap-2">
                {[
                  '05 efectos en vivo',
                  '05 reptiles propios',
                  '04 siluetas PhyloPic',
                  '100% SVG / CSS',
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
                    ['surfaces', 'petrol-green'],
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
                    <p className="mt-1 font-mono text-[10px] text-neon-mint">003 / fauna</p>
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
                description="El borde neón se mantiene firme; el interior sube en ultravioleta con una ola continua."
                className="xl:col-span-2"
              >
                <div className="flex w-full flex-col items-center gap-4 rounded-2xl border border-dashed border-pure-white/10 bg-obsidian/40 px-4 py-10">
                  <LiquidFill className="w-full max-w-xs">Iniciar inmersión</LiquidFill>
                  <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-pure-white/45">
                    hover · focus · release
                  </p>
                </div>
              </EffectCard>

              <GlowBorder glowColor={glowColor} className="min-h-[21rem] xl:col-span-2">
                <div className="flex h-full min-h-[21rem] flex-col p-6">
                  <EffectHeader
                    index="02"
                    name="Glow Border"
                    trigger="Pointer move"
                    description="El borde y el aura radial persiguen el cursor mediante coordenadas CSS, sin re-renderizar React."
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
                description="Un destello diagonal cruza la superficie. El pulso automático añade un brillo periódico."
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
                description="Cada clic genera una onda desde sus coordenadas exactas. Enter y Space la disparan desde el centro."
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
                description="El botón se contrae, gira como loader ultravioleta durante 1.5s y resuelve con un check dibujado en neón."
                className="xl:col-span-3"
              >
                <div className="flex w-full flex-col items-center gap-5">
                  <MorphToLoader
                    key={morphKey}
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
                      className="rounded-full border border-pure-white/10 px-3 py-1.5 font-mono text-[8px] uppercase tracking-[0.14em] text-pure-white/45 transition-colors hover:border-pure-white/25 hover:text-pure-white"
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
              kicker="Fauna SVG Showcase"
              title="Bestiario en geometría"
              meta="05 propios · 04 PhyloPic"
            />

            <div className="mt-4 flex flex-wrap gap-2">
              {['Low-Poly · 02', 'Line-Art · 03', 'PhyloPic · 04', '0 rásters'].map(
                (item) => (
                  <span
                    key={item}
                    className="rounded-full border border-pure-white/10 bg-pure-white/[0.03] px-3 py-1.5 font-mono text-[8px] uppercase tracking-[0.14em] text-pure-white/45"
                  >
                    {item}
                  </span>
                ),
              )}
            </div>

            <div className="mt-10 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-mono text-[8px] uppercase tracking-[0.2em] text-neon-mint">
                  Bestiario propio
                </p>
                <h3 className="mt-2 font-display text-2xl font-medium tracking-[-0.03em]">
                  Cinco reptiles, una retícula
                </h3>
              </div>
              <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-pure-white/40">
                viewBox 0 0 640 480
              </p>
            </div>

            <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-6">
              <FaunaCard
                index="01 / LOW-POLY"
                name="Tortuga marina"
                scientificName="Chelonia mydas"
                technique="Spring assembly"
                description="Caparazón facetado en tonos menta, petróleo y ultravioleta. El ensamblado usa stagger con un spring físico de anime.js."
                className="xl:col-span-3"
                footer={
                  <>
                    <TriggerButton onClick={() => setTurtleAssemblyKey((key) => key + 1)}>
                      Ensamblar
                    </TriggerButton>
                    <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-pure-white/40">
                      spring · stagger
                    </span>
                  </>
                }
              >
                <SeaTurtleLowPoly
                  className="h-auto w-full"
                  assemblyKey={turtleAssemblyKey}
                />
              </FaunaCard>

              <FaunaCard
                index="02 / LOW-POLY"
                name="Camaleón"
                scientificName="Chamaeleonidae"
                technique="Camo wave"
                description="Ojo ultravioleta y cuerpo facetado. Cada trigger recorre las facetas con una ola de color y regresa a la paleta base."
                className="xl:col-span-3"
                footer={
                  <>
                    <TriggerButton
                      tone="purple"
                      onClick={() => setChameleonCamouflageKey((key) => key + 1)}
                    >
                      Lanzar camuflaje
                    </TriggerButton>
                    <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-pure-white/40">
                      mint · petrol · uv
                    </span>
                  </>
                }
              >
                <ChameleonLowPoly
                  className="h-auto w-full"
                  camouflageKey={chameleonCamouflageKey}
                />
              </FaunaCard>

              <FaunaCard
                index="03 / LINE-ART"
                name="Víbora"
                scientificName="Viperidae"
                technique="Line drawing"
                description="Un único trazo continuo en ultravioleta. svg.createDrawable revela el cuerpo y luego la cabeza, el ojo y la lengua."
                className="xl:col-span-2"
                footer={
                  <TriggerButton onClick={() => setViperDrawKey((key) => key + 1)}>
                    Redibujar trazo
                  </TriggerButton>
                }
              >
                <ViperLineArt className="h-auto w-full" drawKey={viperDrawKey} />
              </FaunaCard>

              <FaunaCard
                index="04 / LINE-ART"
                name="Gecko"
                scientificName="Gekko gecko"
                technique="Motion path"
                description="Trazos menta y una ruta punteada por la espina. El pulso luminoso viaja con createMotionPath desde la cola a la cabeza."
                className="xl:col-span-2"
                footer={
                  <>
                    <TriggerButton onClick={() => setGeckoDrawKey((key) => key + 1)}>
                      Dibujar
                    </TriggerButton>
                    <TriggerButton
                      tone="purple"
                      onClick={() => setGeckoPulseKey((key) => key + 1)}
                    >
                      Pulso
                    </TriggerButton>
                  </>
                }
              >
                <GeckoLineArt
                  className="h-auto w-full"
                  drawKey={geckoDrawKey}
                  pulseKey={geckoPulseKey}
                />
              </FaunaCard>

              <FaunaCard
                index="05 / LINE-ART"
                name="Tortuga terrestre"
                scientificName="Testudines"
                technique="Plate highlight"
                description="Caparazón dividido en seis placas con data-segment. Cada botón ilumina una placa distinta, listo para conectarse a las FAQ."
                className="md:col-span-2 xl:col-span-2"
                footer={
                  <PlateControl active={activePlate} onChange={setActivePlate} count={6} />
                }
              >
                <TortoiseLineArt
                  className="h-auto w-full"
                  activePlate={activePlate}
                  drawKey={0}
                />
              </FaunaCard>
            </div>

            <div className="mt-14 border-t border-pure-white/10 pt-10">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="font-mono text-[8px] uppercase tracking-[0.2em] text-ultraviolet">
                    PhyloPic / local-first
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-medium tracking-[-0.03em]">
                    Cuatro siluetas reales
                  </h3>
                </div>
                <p className="max-w-md text-xs leading-5 text-pure-white/45">
                  SVG descargados desde <span className="text-pure-white/70">vectorFile</span>,
                  optimizados con SVGO y registrados con UUID, atribución y licencia. Ninguna
                  silueta se carga desde un ráster.
                </p>
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {PHYLOPIC_ASSETS.map((asset, index) => (
                  <article
                    key={asset.slug}
                    className="group flex flex-col rounded-2xl border border-pure-white/10 bg-petrol-green/15 p-4 transition-colors duration-300 hover:border-neon-mint/25"
                  >
                    <div className="flex items-center justify-between gap-2 font-mono text-[8px] uppercase tracking-[0.14em]">
                      <span className="text-neon-mint">
                        PHYLO / {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="text-pure-white/40">SVG local</span>
                    </div>

                    <div className="mt-4">
                      <h4 className="font-display text-lg font-medium tracking-[-0.02em]">
                        {asset.commonName}
                      </h4>
                      <p className="mt-0.5 font-mono text-[9px] text-pure-white/40 italic">
                        {asset.scientificName}
                      </p>
                    </div>

                    <PhyloPicSilhouette
                      source={{ mode: 'local', asset }}
                      className="mt-3 flex-1"
                      imageClassName="invert opacity-85 transition-all duration-300 group-hover:scale-[1.03] group-hover:opacity-100"
                    />
                  </article>
                ))}
              </div>

              <p className="mt-4 font-mono text-[8px] uppercase tracking-[0.14em] text-pure-white/40">
                Atribución y licencia enlazadas bajo cada silueta · PhyloPic API v2
              </p>
            </div>
          </section>
        </main>

        <footer className="flex flex-col justify-between gap-3 border-t border-pure-white/10 py-8 font-mono text-[8px] uppercase tracking-[0.16em] text-pure-white/45 sm:flex-row">
          <p>ProwLab · Fauna SVG Sandbox · Paso 03</p>
          <p>
            Signed by <span className="text-ultraviolet">prow_ag</span> · 0 rásters
          </p>
        </footer>
      </div>
    </div>
  )
}

export default App
