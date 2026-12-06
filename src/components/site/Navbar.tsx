import type { MouseEvent } from 'react'
import { scrollToSection } from '../../lib/scrollToSection'

const NAV_ITEMS = [
  { href: '#problem', label: 'Problema' },
  { href: '#benefits', label: 'Beneficios' },
  { href: '#how-it-works', label: 'Cómo funciona' },
  { href: '#faq', label: 'FAQ' },
] as const

function handleSectionClick(event: MouseEvent<HTMLAnchorElement>, href: string) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  event.preventDefault()
  scrollToSection(href.replace('#', ''))
}

export function Navbar({ onOpenSandbox }: { onOpenSandbox: () => void }) {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-pure-white/10 bg-obsidian/85 backdrop-blur-xl">
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between gap-4 py-3.5">
          <a
            href="#hero"
            onClick={(event) => handleSectionClick(event, '#hero')}
            className="flex items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neon-mint"
            aria-label="ProwLab, volver al inicio"
          >
            <img
              src={`${import.meta.env.BASE_URL}favicon.svg`}
              width="32"
              height="32"
              alt=""
              className="size-8 rounded-lg ring-1 ring-pure-white/10 shadow-[0_0_24px_-10px_rgba(0,220,130,0.9)]"
            />
            <span className="font-display text-base font-semibold tracking-[-0.03em]">
              ProwLab
            </span>
            <span className="ml-1 hidden font-mono text-[8px] uppercase tracking-[0.2em] text-pure-white/35 lg:inline">
              fauna / code / motion
            </span>
          </a>

          <div className="flex items-center gap-5">
            <nav
              aria-label="Secciones principales"
              className="hidden items-center gap-6 md:flex"
            >
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(event) => handleSectionClick(event, item.href)}
                  className="font-mono text-[9px] uppercase tracking-[0.16em] text-pure-white/50 transition-colors duration-200 hover:text-neon-mint"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <button
              type="button"
              onClick={onOpenSandbox}
              className="inline-flex items-center gap-2 rounded-full border border-pure-white/10 bg-pure-white/[0.03] px-3 py-1.5 font-mono text-[8px] uppercase tracking-[0.16em] text-pure-white/65 transition-colors duration-200 hover:border-ultraviolet/35 hover:bg-ultraviolet/[0.06] hover:text-pure-white"
            >
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-ultraviolet shadow-[0_0_9px_rgba(168,85,247,0.8)]"
              />
              Sandbox
            </button>
          </div>
        </div>

        <nav
          aria-label="Secciones principales en móvil"
          className="flex items-center justify-between border-t border-pure-white/[0.06] py-2 md:hidden"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(event) => handleSectionClick(event, item.href)}
              className="font-mono text-[8px] uppercase tracking-[0.12em] text-pure-white/45 transition-colors hover:text-neon-mint"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
