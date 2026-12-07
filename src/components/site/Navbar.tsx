import { useEffect, useState } from 'react'
import type { MouseEvent } from 'react'
import { scrollToSection } from '../../lib/scrollToSection'
import { cn } from '../../lib/cn'

const NAV_ITEMS = [
  { href: '#problem', label: 'Problema' },
  { href: '#benefits', label: 'Beneficios' },
  { href: '#how-it-works', label: 'Proceso' },
  { href: '#faq', label: 'FAQ' },
] as const

function handleSectionClick(event: MouseEvent<HTMLAnchorElement>, href: string) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  event.preventDefault()
  scrollToSection(href.replace('#', ''))
}

export function Navbar({ onOpenSandbox }: { onOpenSandbox: () => void }) {
  const [active, setActive] = useState<string | null>(null)

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return

    const sections = NAV_ITEMS.map((item) =>
      document.querySelector<HTMLElement>(item.href),
    ).filter((section): section is HTMLElement => section !== null)

    const visible = new Set<string>()
    /**
     * La banda de lectura ocupa el 2% central del viewport (46% a 48%).
     * Es el punto donde una sección ya domina la mirada sin que la anterior
     * haya desaparecido por completo. Sin scroll listener: solo cruces.
     */
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id)
          else visible.delete(entry.target.id)
        }

        const current = NAV_ITEMS.find((item) => visible.has(item.href.slice(1)))
        setActive(current?.href ?? null)
      },
      { rootMargin: '-46% 0px -52% 0px', threshold: 0 },
    )

    for (const section of sections) observer.observe(section)
    return () => observer.disconnect()
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Superficie opaca: 64 px en desktop y 100 px en móvil. Sin blur ni sombra. */}
      <div
        aria-hidden="true"
        className="sc-nav-surface pointer-events-none absolute inset-0 bg-obsidian"
      />

      {/* La hairline de 1 px permanece: el instrumento siempre está separado. */}
      <span
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-px bg-[var(--hairline)]"
      />

      <div className="container-page relative">
        <div className="flex h-14 items-center justify-between gap-4 md:h-16">
          <a
            href="#hero"
            onClick={(event) => handleSectionClick(event, '#hero')}
            className="flex h-full min-h-11 min-w-0 items-center gap-3"
            aria-label="ProwLab, volver al inicio"
          >
            <img
              src={`${import.meta.env.BASE_URL}favicon.svg`}
              width="24"
              height="24"
              alt=""
              className="size-6 shrink-0"
            />
            <span className="font-display text-[20px] leading-none font-semibold tracking-[-0.03em] text-ink md:text-[18px]">
              ProwLab
            </span>
            <span className="hidden items-center gap-3 xl:flex">
              <span
                aria-hidden="true"
                className="h-3.5 w-px bg-[var(--hairline)]"
              />
              <span className="font-mono text-[11px] tracking-[0.08em] text-ink-meta-text">
                fauna / código / movimiento
              </span>
            </span>
          </a>

          <div className="flex items-center gap-3">
            <nav
              aria-label="Secciones principales"
              className="hidden items-center gap-7 md:flex"
            >
              {NAV_ITEMS.map((item) => {
                const isActive = active === item.href
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(event) => handleSectionClick(event, item.href)}
                    aria-current={isActive ? 'location' : undefined}
                    className={cn(
                      'relative inline-flex min-h-11 items-center font-mono text-xs uppercase tracking-[0.12em] transition-colors duration-150 ease-out-strong',
                      isActive ? 'text-mint' : 'text-ink-secondary hover:text-ink',
                    )}
                  >
                    <span className="relative">
                      {item.label}
                      {isActive ? (
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-0 -bottom-1.5 h-px bg-mint"
                        />
                      ) : null}
                    </span>
                  </a>
                )
              })}
            </nav>

            <button
              type="button"
              onClick={onOpenSandbox}
              className="inline-flex h-11 shrink-0 items-center justify-center rounded-[2px] border border-[var(--hairline)] px-4 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-secondary transition-[color,border-color,transform] duration-150 ease-out-strong hover:border-[var(--hairline-strong)] hover:text-ink active:scale-[0.985] md:h-10"
            >
              Sandbox
            </button>
          </div>
        </div>

        <nav
          aria-label="Secciones principales en móvil"
          className="relative grid h-11 grid-cols-4 md:hidden"
        >
          <span
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-px bg-[var(--hairline)]"
          />
          {NAV_ITEMS.map((item) => {
            const isActive = active === item.href
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(event) => handleSectionClick(event, item.href)}
                aria-current={isActive ? 'location' : undefined}
                className={cn(
                  'flex h-full items-center justify-center font-mono text-[11px] uppercase tracking-[0.12em] transition-colors duration-150 ease-out-strong active:text-ink',
                  isActive ? 'text-mint' : 'text-ink-secondary',
                )}
              >
                <span className="relative">
                  {item.label}
                  {isActive ? (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-1.5 h-px bg-mint"
                    />
                  ) : null}
                </span>
              </a>
            )
          })}
        </nav>
      </div>

      <span
        aria-hidden="true"
        className="sc-progress absolute inset-x-0 bottom-0 z-10 h-px bg-mint"
      />
    </header>
  )
}
