import { useEffect, useRef, useState } from 'react'
import { PHYLOPIC_ASSETS } from '../components/animals'
import { MorphToLoader } from '../components/effects'
import type { MorphStatus } from '../components/effects'
import { prefersReducedMotion } from '../animations'
import { cn } from '../lib/cn'

const REPO_URL = 'https://github.com/IsaacA-Dev/ProwLab'
const PORTFOLIO_URL = 'https://isaaca-dev.github.io/portfolio/'

const ACCESS_EXIT_MS = 160

const FOOTER_LINKS = [
  { label: 'Repositorio', href: REPO_URL, external: true },
  { label: 'Portafolio', href: PORTFOLIO_URL, external: true },
  { label: 'PhyloPic', href: 'https://www.phylopic.org/', external: true },
  { label: 'Volver arriba', href: '#hero', external: false },
] as const

/**
 * Cierre final · la única composición centrada de la landing.
 *
 * Sin tarjeta, sin sombra y sin marca de agua: un titular, un CTA con morph y
 * dos accesos de texto. El panel de accesos reserva 144 px para que el morph
 * nunca empuje el footer, y el colofón reúne las ocho atribuciones completas.
 */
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
      className="scene-final scroll-mt-28 border-t border-[color:var(--hairline)] pt-20 pb-16 md:scroll-mt-24 lg:pt-40 lg:pb-24"
    >
      <div className="editorial-container">
        <div className="mx-auto max-w-[40rem] text-center">
          <div className="flex items-center justify-center gap-3">
            <span aria-hidden="true" className="h-px w-6 bg-mint/55" />
            <p className="type-label text-ink-secondary">05 / Cierre</p>
          </div>

          <h2
            id="final-cta-title"
            className="type-display-2 mx-auto mt-4 max-w-[16ch] text-ink text-balance"
          >
            El laboratorio está abierto.
          </h2>

          <p className="type-lead mx-auto mt-4 text-ink-secondary">
            Explora el código, clona el proyecto o abre el portafolio. Sin formularios
            ni promesas.
          </p>

          <div className="mt-10">
            <MorphToLoader
              onStatusChange={handleMorphStatus}
              successLabel="Listo para explorar"
            >
              Abrir el laboratorio
            </MorphToLoader>
          </div>

          <div aria-live="polite" className="mt-8 min-h-36">
            {showAccess ? (
              <div
                data-leaving={leavingAccess || undefined}
                className={cn(
                  'flex min-h-36 flex-col items-center justify-center transition-[opacity,translate] duration-200 ease-out-strong',
                  'starting:translate-y-1 starting:opacity-0',
                  'data-[leaving=true]:pointer-events-none data-[leaving=true]:translate-y-1 data-[leaving=true]:opacity-0 data-[leaving=true]:duration-150',
                )}
              >
                <div className="flex flex-col items-center sm:flex-row">
                  <a
                    href={REPO_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 px-4 font-mono text-xs tracking-[0.12em] text-ink-secondary uppercase transition-colors hover:text-mint focus-visible:text-mint"
                  >
                    Ver repositorio
                    <span aria-hidden="true">↗</span>
                  </a>
                  <span
                    aria-hidden="true"
                    className="hidden h-6 w-px bg-[color:var(--hairline)] sm:block"
                  />
                  <a
                    href={PORTFOLIO_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 px-4 font-mono text-xs tracking-[0.12em] text-ink-secondary uppercase transition-colors hover:text-mint focus-visible:text-mint"
                  >
                    Abrir portafolio
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>
                <p className="type-meta mt-3 text-ink-meta-text">
                  Accesos directos · sin formularios
                </p>
              </div>
            ) : (
              <p className="flex min-h-36 items-center justify-center font-mono text-[11px] leading-[1.45] text-ink-meta-text">
                Completar el morph para abrir los accesos
              </p>
            )}
          </div>
        </div>

        <footer className="mt-16 border-t border-[color:var(--hairline-strong)] pt-12 lg:mt-20">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-6">
            <div className="lg:col-span-4">
              <p className="font-display text-lg font-semibold tracking-[-0.03em] text-ink">
                ProwLab
              </p>
              <p className="type-meta mt-2 text-ink-meta-text">Edición 005 / 2026</p>
              <p className="type-meta mt-4 max-w-[24ch] text-ink-meta-text">
                Siluetas de PhyloPic. Licencias CC0 1.0 y CC BY 4.0. Atribución y
                origen en cada ficha.
              </p>
            </div>

            <div className="lg:col-span-5">
              <p className="type-label text-ink-meta-text">Atribuciones</p>
              <ul className="mt-3 grid gap-x-8 gap-y-1 sm:grid-cols-2">
                {PHYLOPIC_ASSETS.map((asset) => (
                  <li
                    key={asset.slug}
                    className="flex min-w-0 flex-wrap items-center gap-x-2"
                  >
                    <a
                      href={asset.sourceUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="scientific-name inline-flex min-h-11 items-center transition-colors hover:text-ink"
                    >
                      {asset.scientificName}
                    </a>
                    <span className="type-meta text-ink-meta-text">{asset.attribution}</span>
                    <a
                      href={asset.license.url}
                      target="_blank"
                      rel="noreferrer"
                      className="type-meta inline-flex min-h-11 items-center text-ink-meta-text transition-colors hover:text-mint"
                    >
                      {asset.license.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-3">
              <p className="type-label text-ink-meta-text">Enlaces</p>
              <ul className="mt-3">
                {FOOTER_LINKS.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target={link.external ? '_blank' : undefined}
                      rel={link.external ? 'noreferrer' : undefined}
                      className="inline-flex min-h-11 items-center gap-2 font-mono text-[11px] tracking-[0.12em] text-ink-secondary uppercase transition-colors hover:text-mint"
                    >
                      {link.label}
                      {link.external ? <span aria-hidden="true">↗</span> : null}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col justify-between gap-2 border-t border-[color:var(--hairline)] pt-4 sm:flex-row">
            <p className="font-mono text-[11px] leading-[1.45] text-ink-meta-text">
              ProwLab · Edición 005 · 2026
            </p>
            <p className="font-mono text-[11px] leading-[1.45] text-ink-meta-text">
              React · Tailwind · Anime.js · 0 rásters
            </p>
          </div>
        </footer>
      </div>
    </section>
  )
}
