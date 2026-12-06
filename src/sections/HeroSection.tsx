import { useState } from 'react'
import { PHYLOPIC_ASSETS, PhyloPicSilhouette } from '../components/animals'
import { LiquidFill } from '../components/effects'
import { SpecimenStage } from '../components/ui/SpecimenStage'
import { useInView } from '../hooks/useInView'
import { scrollToSection } from '../lib/scrollToSection'

const REPO_URL = 'https://github.com/IsaacA-Dev/ProwLab'
const TURTLE = PHYLOPIC_ASSETS[0]

export function HeroSection() {
  const [artKey, setArtKey] = useState(0)
  const { ref: artRef, inView } = useInView<HTMLDivElement>()

  const explore = () => scrollToSection('social-proof')

  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="relative scroll-mt-32 overflow-hidden border-b border-pure-white/10 pt-36 pb-14 sm:pt-40 lg:pb-20 md:scroll-mt-24"
    >
      <div
        aria-hidden="true"
        className="sc-hero-atmos pointer-events-none absolute inset-0"
      >
        <div className="absolute -top-24 right-[8%] size-[38rem] rounded-full bg-neon-mint/[0.055] blur-[170px]" />
        <div className="absolute top-[42%] -left-40 size-[30rem] rounded-full bg-ultraviolet/[0.06] blur-[160px]" />
      </div>

      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:gap-14">
          <div className="sc-hero-copy max-w-2xl">
            <div className="flex flex-wrap items-center gap-3 font-mono text-[9px] uppercase tracking-[0.22em]">
              <span aria-hidden="true" className="h-px w-8 bg-neon-mint/60" />
              <span className="text-neon-mint">ProwLab</span>
              <span className="text-pure-white/25">/</span>
              <span className="text-pure-white/40">100% SVG · 0% raster</span>
            </div>

            <h1
              id="hero-title"
              className="mt-7 font-display text-[clamp(2.9rem,6.6vw,6rem)] leading-[0.88] font-semibold tracking-[-0.04em] text-balance"
            >
              Código con{' '}
              <span className="text-neon-mint">sangre fría.</span>
              <br />
              Diseño con{' '}
              <span className="text-ultraviolet">instinto.</span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-7 text-pure-white/60 sm:text-lg sm:leading-8">
              Un laboratorio de diseño e ingeniería donde ocho siluetas anatómicas de
              PhyloPic se mueven con micro-interacciones de Anime.js 5. Sin fotos pesadas:
              SVG, tipografía y física.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <LiquidFill onClick={explore} className="w-full sm:w-auto">
                Explorar el laboratorio
              </LiquidFill>
              <a
                href={REPO_URL}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex min-h-14 items-center justify-center gap-2 rounded-full border border-pure-white/10 px-5 py-3 font-mono text-[9px] uppercase tracking-[0.14em] text-pure-white/65 transition-[color,border-color,scale] duration-150 ease-out-strong hover:border-pure-white/30 hover:text-pure-white active:scale-[0.99]"
              >
                Ver el código
                <span
                  aria-hidden="true"
                  className="transition-[translate] duration-200 ease-out-strong group-hover:translate-x-0.5"
                >
                  ↗
                </span>
              </a>
            </div>

            <dl className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-pure-white/10 pt-4 font-mono text-[8px] uppercase tracking-[0.14em]">
              <div>
                <dt className="text-pure-white/35">Siluetas</dt>
                <dd className="mt-1.5 text-lg font-medium tracking-[-0.02em] text-pure-white">
                  08
                  <span className="ml-1 text-[8px] font-normal text-neon-mint">PhyloPic</span>
                </dd>
              </div>
              <div>
                <dt className="text-pure-white/35">Efectos</dt>
                <dd className="mt-1.5 text-lg font-medium tracking-[-0.02em] text-pure-white">
                  05
                  <span className="ml-1 text-[8px] font-normal text-ultraviolet">live</span>
                </dd>
              </div>
              <div>
                <dt className="text-pure-white/35">Rásters</dt>
                <dd className="mt-1.5 text-lg font-medium tracking-[-0.02em] text-neon-mint">
                  00
                  <span className="ml-1 text-[8px] font-normal text-pure-white/35">CI</span>
                </dd>
              </div>
            </dl>
          </div>

          <div className="sc-hero-art relative">
            <div
              aria-hidden="true"
              className="absolute -inset-6 rounded-[3rem] bg-neon-mint/[0.06] blur-3xl"
            />

            <SpecimenStage
              label="Espécimen 01 / Chelonia mydas"
              meta="PhyloPic · duotono editorial"
              figure="FIG. 01"
              className="relative"
              stageClassName="p-3 sm:p-5"
            >
              <div ref={artRef} className="relative">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-6 right-1 font-display text-[7rem] leading-none font-semibold tracking-[-0.08em] text-pure-white/[0.035] sm:text-[9rem]"
                >
                  01
                </span>

                <span className="absolute top-1 left-2 z-10 font-mono text-[8px] uppercase tracking-[0.18em] text-pure-white/30">
                  Mar abierto / 29°N
                </span>

                <PhyloPicSilhouette
                  key={artKey}
                  asset={TURTLE}
                  alt=""
                  tone="mint"
                  variant="duotone"
                  reveal={inView}
                  pulseKey={artKey}
                  interactive
                  ghost
                  stageClassName="aspect-[4/3]"
                  className="w-full"
                />

                <div className="pointer-events-none absolute inset-x-2 bottom-1 flex items-end justify-between gap-3 font-mono text-[8px] uppercase tracking-[0.16em]">
                  <span className="text-pure-white/45">Chelonia mydas</span>
                  <span className="text-neon-mint/70">Testudines</span>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between gap-3 border-t border-pure-white/10 pt-3">
                <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-pure-white/35">
                  SVG · 7.4 KB · CC BY 4.0
                </span>
                <button
                  type="button"
                  onClick={() => setArtKey((key) => key + 1)}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-pure-white/10 px-3 py-1.5 font-mono text-[8px] uppercase tracking-[0.14em] text-pure-white/55 transition-[color,border-color,scale] duration-150 ease-out-strong hover:border-neon-mint/40 hover:text-neon-mint active:scale-[0.97]"
                >
                  Reanimar
                  <span aria-hidden="true">↻</span>
                </button>
              </div>
            </SpecimenStage>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[8px] uppercase tracking-[0.14em] text-pure-white/30">
              <span>Hover · focus · click</span>
              <span>Edwin Price / PhyloPic</span>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-3 border-t border-pure-white/10 pt-4 font-mono text-[8px] uppercase tracking-[0.16em] text-pure-white/30 sm:mt-20">
          <span className="inline-flex items-center gap-2">
            <span
              aria-hidden="true"
              className="size-1.5 rounded-full bg-neon-mint shadow-[0_0_9px_#00dc82]"
            />
            Laboratorio en vivo
          </span>
          <span>08 siluetas · 05 efectos · 00 rásters</span>
          <span>Build 005 / ProwLab</span>
        </div>
      </div>
    </section>
  )
}
