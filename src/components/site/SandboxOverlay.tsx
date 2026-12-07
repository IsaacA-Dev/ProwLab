import { useEffect, useRef } from 'react'
import { cn } from '../../lib/cn'
import { SandboxView } from '../sandbox/SandboxView'

export interface SandboxOverlayProps {
  /** Visibilidad real; false inicia la transición de salida. */
  open: boolean
  /** Mantiene la superficie en el DOM durante la salida. */
  mounted: boolean
  onClose: () => void
}

/**
 * Superficie de pantalla completa para el banco de pruebas.
 * Bloquea el scroll del documento, escucha Escape, atrapa el foco y devuelve
 * el foco al control de origen al desmontarse. Sin blur ni sombra.
 */
export function SandboxOverlay({ open, mounted, onClose }: SandboxOverlayProps) {
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const previousFocus = useRef<HTMLElement | null>(null)
  const openRef = useRef(open)

  useEffect(() => {
    openRef.current = open
  }, [open])

  useEffect(() => {
    if (!mounted) return

    previousFocus.current = document.activeElement as HTMLElement | null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 0)
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (!openRef.current) return
        event.preventDefault()
        onClose()
        return
      }

      if (event.key !== 'Tab' || !dialogRef.current) return

      const focusable = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.getClientRects().length > 0)

      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (!first || !last) return

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      window.clearTimeout(focusTimer)
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
      previousFocus.current?.focus()
    }
  }, [mounted, onClose])

  if (!mounted) return null

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="sandbox-title"
      data-state={open ? 'open' : 'closed'}
      className={cn(
        'fixed inset-0 z-[100] overflow-y-auto overscroll-contain bg-obsidian text-ink',
        'transition-opacity duration-200 ease-out-strong',
        'starting:opacity-0',
        'data-[state=closed]:pointer-events-none data-[state=closed]:opacity-0 data-[state=closed]:duration-150',
      )}
    >
      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        aria-label="Cerrar sandbox (Esc)"
        title="Cerrar sandbox"
        className="fixed right-4 bottom-4 z-[110] inline-flex size-11 items-center justify-center rounded-xs border border-[color:var(--hairline-strong)] bg-obsidian font-mono text-[11px] tracking-[0.12em] text-ink-secondary uppercase transition-[color,border-color,background-color] duration-150 ease-out-strong hover:text-ink focus-visible:text-ink max-xl:mb-[env(safe-area-inset-bottom)] xl:top-4 xl:bottom-auto xl:h-11 xl:w-auto xl:gap-2 xl:px-3"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          className="size-4 xl:hidden"
          fill="none"
        >
          <path
            d="M5 5l10 10M15 5 5 15"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
        <span className="hidden xl:inline">Cerrar</span>
        <span aria-hidden="true" className="hidden text-ink-meta-text xl:inline">
          Esc
        </span>
      </button>

      <div className="min-h-svh pb-24 xl:pb-0">
        <SandboxView />
      </div>
    </div>
  )
}
