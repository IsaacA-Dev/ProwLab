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
 * Superficie de pantalla completa para conservar el laboratorio de pruebas.
 * Bloquea el scroll del documento, escucha Escape y devuelve el foco al abrirse.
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
      aria-label="ProwLab Sandbox"
      data-state={open ? 'open' : 'closed'}
      className={cn(
        'fixed inset-0 z-[100] overflow-y-auto overscroll-contain bg-obsidian',
        'transition-[opacity,scale] duration-200 ease-out-strong',
        'starting:opacity-0 starting:scale-[0.985]',
        'data-[state=closed]:pointer-events-none data-[state=closed]:opacity-0 data-[state=closed]:scale-[0.99] data-[state=closed]:duration-150',
      )}
    >
      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        aria-label="Cerrar sandbox (Esc)"
        title="Cerrar sandbox"
        className="fixed right-4 bottom-4 z-[110] inline-flex size-12 items-center justify-center rounded-full border border-neon-mint/35 bg-obsidian/95 font-mono text-[8px] uppercase tracking-[0.16em] text-neon-mint shadow-[0_12px_40px_rgba(0,0,0,0.45)] backdrop-blur-md transition-[background-color,border-color,scale] duration-150 ease-out-strong hover:border-neon-mint hover:bg-neon-mint/10 active:scale-[0.96] sm:right-6 sm:bottom-6 sm:size-auto sm:min-h-11 sm:gap-2 sm:px-4 sm:py-2.5"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          className="size-4 sm:hidden"
          fill="none"
        >
          <path
            d="M5 5l10 10M15 5 5 15"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
        <span className="hidden sm:inline">Cerrar</span>
        <span aria-hidden="true" className="hidden text-pure-white/45 sm:inline">
          Esc
        </span>
      </button>

      <div className="min-h-svh pb-24">
        <SandboxView />
      </div>
    </div>
  )
}
