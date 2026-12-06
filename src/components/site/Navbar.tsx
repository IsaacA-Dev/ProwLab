import { useEffect, useRef, useState } from 'react'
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
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState<string | null>(null)
  const progressRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      const y = window.scrollY
      const nextScrolled = y > 16
      setScrolled((current) => (current === nextScrolled ? current : nextScrolled))

      const doc = document.documentElement
      const max = doc.scrollHeight - window.innerHeight
      const progress = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${progress})`
      }
    }

    const requestUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', requestUpdate, { passive: true })
    window.addEventListener('resize', requestUpdate)

    return () => {
      if (frame) window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', requestUpdate)
      window.removeEventListener('resize', requestUpdate)
    }
  }, [])

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return

    const sections = NAV_ITEMS.map((item) =>
      document.querySelector<HTMLElement>(item.href),
    ).filter((section): section is HTMLElement => section !== null)

    const visible = new Set<string>()
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id)
          else visible.delete(entry.target.id)
        }

        const current = NAV_ITEMS.find((item) => visible.has(item.href.slice(1)))
        setActive(current?.href ?? null)
      },
      { rootMargin: '-42% 0px -50% 0px', threshold: 0 },
    )

    for (const section of sections) observer.observe(section)
    return () => observer.disconnect()
  }, [])

  return (
    <header
      data-scrolled={scrolled || undefined}
      className={cn(
        'fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,box-shadow,backdrop-filter] duration-500',
        scrolled
          ? 'border-pure-white/10 bg-obsidian/85 shadow-[0_22px_60px_-48px_rgba(0,0,0,0.95)] backdrop-blur-xl'
          : 'border-transparent bg-obsidian/30 backdrop-blur-md',
      )}
    >
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between gap-4 py-3.5">
          <a
            href="#hero"
            onClick={(event) => handleSectionClick(event, '#hero')}
            className="flex min-h-11 items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neon-mint"
            aria-label="ProwLab, volver al inicio"
          >
            <img
              src={`${import.meta.env.BASE_URL}favicon.svg`}
              width="32"
              height="32"
              alt=""
              className="size-8 rounded-lg shadow-[0_0_24px_-10px_rgba(0,220,130,0.9)] ring-1 ring-pure-white/10"
            />
            <span className="font-display text-base font-semibold tracking-[-0.03em]">
              ProwLab
            </span>
            <span className="ml-1 hidden font-mono text-[8px] uppercase tracking-[0.2em] text-pure-white/35 lg:inline">
              fauna / code / motion
            </span>
          </a>

          <div className="flex items-center gap-4">
            <nav
              aria-label="Secciones principales"
              className="hidden items-center gap-6 md:flex"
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
                      'group relative flex min-h-11 items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] transition-colors duration-200',
                      isActive
                        ? 'text-neon-mint'
                        : 'text-pure-white/50 hover:text-pure-white',
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        'size-1 rounded-full transition-all duration-300',
                        isActive
                          ? 'bg-neon-mint shadow-[0_0_8px_rgba(0,220,130,0.8)]'
                          : 'bg-pure-white/20 group-hover:bg-pure-white/50',
                      )}
                    />
                    {item.label}
                  </a>
                )
              })}
            </nav>

            <button
              type="button"
              onClick={onOpenSandbox}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-pure-white/10 bg-pure-white/[0.03] px-3.5 py-2 font-mono text-[8px] uppercase tracking-[0.16em] text-pure-white/65 transition-colors duration-200 hover:border-ultraviolet/35 hover:bg-ultraviolet/[0.06] hover:text-pure-white"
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
          className="grid grid-cols-4 gap-1 border-t border-pure-white/[0.06] py-1 md:hidden"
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
                  'flex min-h-11 items-center justify-center gap-1.5 rounded-lg font-mono text-[9px] uppercase tracking-[0.1em] transition-colors',
                  isActive ? 'text-neon-mint' : 'text-pure-white/45 hover:text-pure-white',
                )}
              >
                {isActive ? (
                  <span
                    aria-hidden="true"
                    className="size-1 rounded-full bg-neon-mint shadow-[0_0_8px_rgba(0,220,130,0.8)]"
                  />
                ) : null}
                {item.label}
              </a>
            )
          })}
        </nav>
      </div>

      <span
        aria-hidden="true"
        ref={progressRef}
        className="absolute inset-x-0 bottom-0 h-px origin-left bg-gradient-to-r from-neon-mint via-neon-mint/70 to-ultraviolet"
        style={{ transform: 'scaleX(0)' }}
      />
    </header>
  )
}
