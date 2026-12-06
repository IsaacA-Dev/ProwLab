import { useEffect, useRef, useState } from 'react'
import { PHYLOPIC_ASSETS, phyloPicAssetUrl } from '../components/animals'
import { MorphToLoader } from '../components/effects'
import type { MorphStatus } from '../components/effects'
import { SectionHeading } from '../components/ui/SectionHeading'
import { prefersReducedMotion } from '../animations'
import { cn } from '../lib/cn'

const REPO_URL = 'https://github.com/IsaacA-Dev/ProwLab'
const PORTFOLIO_URL = 'https://isaaca-dev.github.io/portfolio/'
const TURTLE = PHYLOPIC_ASSETS[0]

const ACCESS_EXIT_MS = 160

export function FinalCtaSection() {
  const [showAccess, setShowAccess] = useState(false)
  const [leavingAccess, setLeavingAccess] = useState(false)
  const accessTimer = useRef(0)

  useEffect(() => {
    return () => {
      if (accessTimer.current) window.clearTimeout(accessTimer.current)
    }
  }, [])

  const handleMorphStatus = (status: MorphStatus) => {
    if (accessTimer.current) {
      window.clearTimeout(accessTimer.current)
      accessTimer.current = 0
    }

    if (status === 'success') {
      setShowAccess(true)
      setLeavingAccess(false)
      return
    }

    if (!showAccess) return

    // El panel sale más rápido y más discreto de lo que entra. Si el morph
    // vuelve a success antes del timeout, el handler cancela la salida.
    setLeavingAccess(true)
    accessTimer.current = window.setTimeout(
      () => {
        setShowAccess(false)
        setLeavingAccess(false)
        accessTimer.current = 0
      },
      prefersReducedMotion() ? 0 : ACCESS_EXIT_MS,
    )
  }

  return (
    <section
      id="final-cta"
      aria-labelledby="final-cta-title"
      className="scene-final scroll-mt-32 py-16 sm:py-20 lg:py-24 md:scroll-mt-24"
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="relative isolate overflow-hidden rounded-[2.5rem] border border-neon-mint/20 bg-petrol-green/15 px-5 py-16 text-center shadow-[0_40px_120px_-70px_rgba(0,220,130,0.45)] sm:px-10 sm:py-20">
          <img
            src={phyloPicAssetUrl(TURTLE)}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -bottom-16 w-[42rem] max-w-[130%] opacity-[0.055] invert sm:-right-16"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(0,220,130,0.12),transparent_55%)]"
          />
          <div
            aria-hidden="true"
            className="sc-final-focus pointer-events-none absolute inset-0"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-10 left-6 font-display text-[11rem] leading-none font-semibold tracking-[-0.09em] text-pure-white/[0.025] sm:left-10"
          >
            05
          </span>

          <div className="relative flex items-center justify-between gap-4 border-b border-pure-white/10 pb-4 text-left font-mono text-[8px] uppercase tracking-[0.18em] text-pure-white/30">
            <span>Experimento 05 / Cierre</span>
            <span className="text-neon-mint/60">Open source · Build 005</span>
          </div>

          <div className="relative mx-auto mt-12 max-w-2xl">
            <SectionHeading
              id="final-cta-title"
              eyebrow="05 // EXPERIMENTO FINAL"
              title="¿Listo para romper la rutina visual?"
              description="Explora el código fuente, clona el laboratorio o conecta conmigo para construir interfaces que sí se sientan vivas."
              align="center"
              className="mx-auto"
            />

            <div className="mt-9">
              <MorphToLoader
                onStatusChange={handleMorphStatus}
                successLabel="Listo para explorar"
              >
                Lanzar experimento
              </MorphToLoader>
            </div>

            <div aria-live="polite" className="mt-6 min-h-52 sm:min-h-36">
              {showAccess ? (
                <div
                  data-leaving={leavingAccess || undefined}
                  className={cn(
                    'transition-[opacity,translate,scale] duration-300 ease-out-strong',
                    'starting:opacity-0 starting:translate-y-2.5 starting:scale-[0.985]',
                    'data-[leaving=true]:pointer-events-none data-[leaving=true]:opacity-0 data-[leaving=true]:translate-y-1.5 data-[leaving=true]:scale-[0.99] data-[leaving=true]:duration-150',
                  )}
                >
                  <div className="mx-auto max-w-lg rounded-2xl border border-neon-mint/25 bg-obsidian/70 p-4">
                    <p className="font-mono text-[8px] uppercase tracking-[0.18em] text-neon-mint">
                      Accesos desbloqueados
                    </p>
                    <p className="mt-2 text-sm text-pure-white/55">
                      El laboratorio está abierto. Elige por dónde entrar.
                    </p>
                    <div className="mt-4 flex flex-wrap justify-center gap-2">
                      <a
                        href={REPO_URL}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex min-h-11 items-center gap-2 rounded-full border border-pure-white/15 px-4 py-2 font-mono text-[8px] uppercase tracking-[0.14em] text-pure-white/75 transition-[color,border-color,scale] duration-150 ease-out-strong hover:border-neon-mint/50 hover:text-neon-mint active:scale-[0.97]"
                      >
                        Ver repositorio <span aria-hidden="true">↗</span>
                      </a>
                      <a
                        href={PORTFOLIO_URL}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex min-h-11 items-center gap-2 rounded-full border border-pure-white/15 px-4 py-2 font-mono text-[8px] uppercase tracking-[0.14em] text-pure-white/75 transition-[color,border-color,scale] duration-150 ease-out-strong hover:border-ultraviolet/50 hover:text-ultraviolet active:scale-[0.97]"
                      >
                        Abrir portafolio <span aria-hidden="true">↗</span>
                      </a>
                    </div>
                  </div>
                </div>
              ) : (
                <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-pure-white/35">
                  Completar el morph para desbloquear los accesos
                </p>
              )}
            </div>
          </div>

          <div className="relative mt-10 flex items-center justify-between gap-4 border-t border-pure-white/10 pt-4 text-left font-mono text-[8px] uppercase tracking-[0.16em] text-pure-white/25">
            <span>PhyloPic / local-first</span>
            <span className="text-neon-mint/50">0% raster</span>
          </div>
        </div>

        <footer className="mt-12 border-t border-pure-white/10 pt-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
            <div>
              <p className="font-display text-sm font-medium tracking-[-0.02em] text-pure-white/80">
                ProwLab · Build 005
              </p>
              <p className="mt-2 max-w-xl font-mono text-[9px] uppercase leading-5 tracking-[0.12em] text-pure-white/35">
                Siluetas anatómicas por{' '}
                <span className="text-pure-white/60">
                  Edwin Price, Beth Reinke, Alex Slavenko, Birgit Szabo, Carola Mauel,
                  Amy Beauvois y Steven Traver
                </span>{' '}
                vía PhyloPic. Licencias CC BY 4.0 y CC0 1.0; autores y fuentes completos en
                la galería de especies.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap items-center gap-3 font-mono text-[9px] uppercase tracking-[0.14em]">
              <a
                href="#social-proof"
                className="text-pure-white/45 transition-colors hover:text-neon-mint"
              >
                Atribuciones
              </a>
              <span aria-hidden="true" className="text-pure-white/20">
                /
              </span>
              <a
                href="https://www.phylopic.org/"
                target="_blank"
                rel="noreferrer"
                className="text-pure-white/45 transition-colors hover:text-neon-mint"
              >
                PhyloPic ↗
              </a>
              <span aria-hidden="true" className="text-pure-white/20">
                /
              </span>
              <span className="text-ultraviolet">prow_ag</span>
            </div>
          </div>
        </footer>
      </div>
    </section>
  )
}
