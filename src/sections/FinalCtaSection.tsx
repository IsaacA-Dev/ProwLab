import { animate, stagger } from 'animejs'
import { useLayoutEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { PHYLOPIC_ASSETS, phyloPicAssetUrl } from '../components/animals'
import { MorphToLoader } from '../components/effects'
import type { MorphStatus } from '../components/effects'
import { SectionHeading } from '../components/ui/SectionHeading'
import { prefersReducedMotion } from '../animations'

const REPO_URL = 'https://github.com/IsaacA-Dev/ProwLab'
const PORTFOLIO_URL = 'https://isaaca-dev.github.io/portfolio/'
const TURTLE = PHYLOPIC_ASSETS[0]

function LinkReveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const node = ref.current
    if (!node || prefersReducedMotion()) return

    const links = node.querySelectorAll<HTMLElement>('[data-reveal-link]')
    for (const link of links) {
      link.style.opacity = '0'
      link.style.transform = 'translateY(14px)'
    }

    const animation = animate(links, {
      opacity: [0, 1],
      translateY: [14, 0],
      duration: 620,
      delay: stagger(90, { start: 100 }),
      ease: 'outExpo',
    })

    return () => {
      animation.cancel()
    }
  }, [])

  return <div ref={ref}>{children}</div>
}

export function FinalCtaSection() {
  const [morphStatus, setMorphStatus] = useState<MorphStatus>('idle')

  return (
    <section
      id="final-cta"
      aria-labelledby="final-cta-title"
      className="scroll-mt-32 py-16 sm:py-20 lg:py-24 md:scroll-mt-24"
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
                onStatusChange={setMorphStatus}
                successLabel="Listo para explorar"
              >
                Lanzar experimento
              </MorphToLoader>
            </div>

            <div aria-live="polite" className="mt-6 min-h-48 sm:min-h-32">
              {morphStatus === 'success' ? (
                <LinkReveal>
                  <div className="mx-auto max-w-lg rounded-2xl border border-neon-mint/25 bg-obsidian/70 p-4">
                    <p className="font-mono text-[8px] uppercase tracking-[0.18em] text-neon-mint">
                      Accesos desbloqueados
                    </p>
                    <p className="mt-2 text-sm text-pure-white/55">
                      El laboratorio está abierto. Elige por dónde entrar.
                    </p>
                    <div className="mt-4 flex flex-wrap justify-center gap-2">
                      <a
                        data-reveal-link
                        href={REPO_URL}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex min-h-11 items-center gap-2 rounded-full border border-pure-white/15 px-4 py-2 font-mono text-[8px] uppercase tracking-[0.14em] text-pure-white/75 transition-colors hover:border-neon-mint/50 hover:text-neon-mint"
                      >
                        Ver repositorio <span aria-hidden="true">↗</span>
                      </a>
                      <a
                        data-reveal-link
                        href={PORTFOLIO_URL}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex min-h-11 items-center gap-2 rounded-full border border-pure-white/15 px-4 py-2 font-mono text-[8px] uppercase tracking-[0.14em] text-pure-white/75 transition-colors hover:border-ultraviolet/50 hover:text-ultraviolet"
                      >
                        Abrir portafolio <span aria-hidden="true">↗</span>
                      </a>
                    </div>
                  </div>
                </LinkReveal>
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
