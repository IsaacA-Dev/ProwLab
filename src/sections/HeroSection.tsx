import { useState } from 'react'
import { SeaTurtleLowPoly } from '../components/animals'
import { SEA_TURTLE_POLYGON_COUNT } from '../components/animals/lowpoly/seaTurtleMesh'
import { LiquidFill } from '../components/effects'
import { scrollToSection } from '../lib/scrollToSection'

const REPO_URL = 'https://github.com/IsaacA-Dev/ProwLab'

export function HeroSection() {
  const [assemblyKey, setAssemblyKey] = useState(0)

  const explore = () => scrollToSection('social-proof')

  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="relative scroll-mt-32 md:scroll-mt-24 overflow-hidden border-b border-pure-white/10 pt-32 pb-14 sm:pt-36 lg:pt-40 lg:pb-20"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:gap-16">
          <div className="max-w-2xl">
            <p className="font-mono text-[10px] uppercase leading-5 tracking-[0.24em] text-neon-mint">
              PROWLAB · BY PROW_AG · 100% SVG / 0% RASTER
            </p>

            <h1
              id="hero-title"
              className="mt-6 font-display text-[clamp(2.75rem,7vw,6.5rem)] leading-[0.9] font-semibold tracking-[-0.06em] text-balance"
            >
              Código con{' '}
              <span className="text-neon-mint">sangre fría.</span>{' '}
              <br />
              Animaciones{' '}
              <span className="bg-gradient-to-r from-pure-white via-pure-white to-ultraviolet bg-clip-text text-transparent">
                vivas.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-7 text-pure-white/60 sm:text-lg sm:leading-8">
              Un laboratorio interactivo donde la geometría vectorial, los reptiles y anime.js
              se encuentran. Sin imágenes PNG, sin fotos pesadas: solo polígonos, trazos y
              micro-interacciones experimentales.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
              <LiquidFill onClick={explore} className="w-full sm:w-auto">
                Explorar el laboratorio
              </LiquidFill>
              <a
                href={REPO_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-pure-white/10 px-5 py-3 font-mono text-[9px] uppercase tracking-[0.14em] text-pure-white/65 transition-colors duration-200 hover:border-pure-white/30 hover:text-pure-white"
              >
                Ver repositorio en GitHub
                <span aria-hidden="true">→</span>
              </a>
            </div>

            <div className="mt-9 flex flex-wrap gap-x-5 gap-y-2 font-mono text-[8px] uppercase tracking-[0.16em] text-pure-white/35">
              <span>05 reptiles propios</span>
              <span className="text-neon-mint/60">+</span>
              <span>04 siluetas PhyloPic</span>
              <span className="text-neon-mint/60">+</span>
              <span>05 efectos</span>
            </div>
          </div>

          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute -inset-8 rounded-full bg-neon-mint/[0.06] blur-3xl"
            />
            <div className="relative overflow-hidden rounded-[2rem] border border-pure-white/10 bg-petrol-green/15 p-3 shadow-[0_35px_100px_-50px_rgba(0,220,130,0.4)] sm:p-4">
              <div className="flex items-center justify-between gap-3 border-b border-pure-white/10 px-1 pb-3 font-mono text-[8px] uppercase tracking-[0.16em]">
                <span className="text-neon-mint">Espécimen 01 / Chelonia mydas</span>
                <span className="text-pure-white/35">Low-Poly · Spring</span>
              </div>

              <button
                type="button"
                onClick={() => setAssemblyKey((key) => key + 1)}
                aria-label="Reensamblar la tortuga marina Low-Poly"
                className="group relative mt-3 block w-full cursor-pointer overflow-hidden rounded-2xl bg-obsidian/45 p-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neon-mint sm:p-5"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'radial-gradient(circle at 50% 48%, rgba(0, 220, 130, 0.1), transparent 62%)',
                  }}
                />
                <svg
                  aria-hidden="true"
                  viewBox="0 0 200 200"
                  className="pointer-events-none absolute -top-14 -right-14 size-44 text-neon-mint/15"
                >
                  <circle cx="100" cy="100" r="72" fill="none" stroke="currentColor" strokeWidth="1" />
                  <circle cx="100" cy="100" r="46" fill="none" stroke="currentColor" strokeWidth="1" />
                  <path d="M100 6v188M6 100h188" fill="none" stroke="currentColor" strokeWidth="1" />
                </svg>

                <SeaTurtleLowPoly
                  className="relative h-auto w-full transition-transform duration-500 group-hover:scale-[1.015]"
                  assemblyKey={assemblyKey}
                />

                <div className="relative mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-pure-white/10 pt-3 font-mono text-[8px] uppercase tracking-[0.14em]">
                  <span className="inline-flex items-center gap-2 text-neon-mint">
                    <span
                      aria-hidden="true"
                      className="size-1.5 rounded-full bg-neon-mint shadow-[0_0_9px_#00dc82]"
                    />
                    Click para reensamblar
                  </span>
                  <span className="text-pure-white/35">
                    {SEA_TURTLE_POLYGON_COUNT} polígonos / física spring
                  </span>
                </div>
              </button>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-3 border-t border-pure-white/10 pt-4 font-mono text-[8px] uppercase tracking-[0.16em] text-pure-white/30 sm:mt-20">
          <span>Scroll para explorar</span>
          <span>09 especímenes vectoriales</span>
          <span>Build 004 / ProwLab</span>
        </div>
      </div>
    </section>
  )
}
