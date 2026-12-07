import { animate } from 'animejs'
import type { JSAnimation } from 'animejs'
import { useEffect, useRef, useState } from 'react'
import type { ButtonHTMLAttributes, MouseEvent } from 'react'
import { MOTION, drawStroke, prefersReducedMotion } from '../../animations'
import { cn } from '../../lib/cn'

export type MorphStatus = 'idle' | 'loading' | 'success'

export interface MorphToLoaderProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Duración de la carga simulada. */
  loadDuration?: number
  /** Texto del estado final; se mide para dimensionar la píldora. */
  successLabel?: string
  onStatusChange?: (status: MorphStatus) => void
}

type ButtonMetrics = {
  width: number
  borderRadius: string
  paddingLeft: string
  paddingRight: string
}

const LOADER_SIZE = 56

/**
 * Morph to Loader · botón que se contrae a un spinner y resuelve en una
 * píldora de éxito centrada.
 *
 * El wrapper reserva 56 px de altura y mantiene el botón centrado en todo
 * momento. El morph solo anima ancho, radio y padding; el panel de accesos que
 * lo acompaña reserva 144 px, de modo que el cierre no sufre CLS.
 */
export function MorphToLoader({
  children,
  className,
  loadDuration = 1200,
  successLabel = 'Listo para explorar',
  onStatusChange,
  onClick,
  disabled,
  type = 'button',
  ...props
}: MorphToLoaderProps) {
  const [status, setStatus] = useState<MorphStatus>('idle')
  const buttonRef = useRef<HTMLButtonElement>(null)
  const checkRef = useRef<SVGPathElement>(null)
  const successContentRef = useRef<HTMLSpanElement>(null)
  const morphAnimation = useRef<JSAnimation | null>(null)
  const settleAnimation = useRef<JSAnimation | null>(null)
  const checkAnimation = useRef<JSAnimation | null>(null)
  const initialMetrics = useRef<ButtonMetrics | null>(null)
  const resetting = useRef(false)
  const lastReportedStatus = useRef<MorphStatus | null>(null)

  useEffect(() => {
    if (lastReportedStatus.current === status) return
    lastReportedStatus.current = status
    onStatusChange?.(status)
  }, [status, onStatusChange])

  useEffect(() => {
    if (status !== 'loading') return

    const timeout = window.setTimeout(() => setStatus('success'), loadDuration)
    return () => window.clearTimeout(timeout)
  }, [loadDuration, status])

  useEffect(() => {
    if (status !== 'success' || prefersReducedMotion() || !checkRef.current) return

    checkAnimation.current = drawStroke(checkRef.current, {
      duration: MOTION.duration.draw,
      delay: 60,
      stagger: 0,
      ease: MOTION.ease.enter,
    })

    return () => {
      checkAnimation.current?.cancel()
      checkAnimation.current = null
    }
  }, [status])

  useEffect(() => {
    return () => {
      morphAnimation.current?.cancel()
      settleAnimation.current?.cancel()
      checkAnimation.current?.cancel()
    }
  }, [])

  const clearSizingStyles = () => {
    const button = buttonRef.current
    if (!button) return

    button.style.removeProperty('width')
    button.style.removeProperty('border-radius')
    button.style.removeProperty('padding-left')
    button.style.removeProperty('padding-right')
  }

  const reset = () => {
    const button = buttonRef.current
    const metrics = initialMetrics.current
    setStatus('idle')

    checkAnimation.current?.cancel()
    morphAnimation.current?.cancel()
    settleAnimation.current?.cancel()

    if (!button || !metrics) {
      clearSizingStyles()
      return
    }

    if (prefersReducedMotion()) {
      clearSizingStyles()
      return
    }

    resetting.current = true
    settleAnimation.current = animate(button, {
      width: metrics.width,
      borderRadius: metrics.borderRadius,
      paddingLeft: metrics.paddingLeft,
      paddingRight: metrics.paddingRight,
      // Salida más corta y seca que la entrada: el usuario ya decidió volver.
      duration: MOTION.duration.morphExit,
      ease: MOTION.ease.enter,
      onComplete: () => {
        resetting.current = false
        clearSizingStyles()
      },
    })
  }

  useEffect(() => {
    if (status !== 'success') return

    const button = buttonRef.current
    if (!button) return

    const contentWidth = successContentRef.current?.getBoundingClientRect().width ?? 0
    const targetWidth = Math.max(LOADER_SIZE, Math.ceil(contentWidth) + 44)

    if (prefersReducedMotion()) {
      button.style.width = `${targetWidth}px`
      button.style.borderRadius = '9999px'
      return
    }

    morphAnimation.current?.cancel()
    morphAnimation.current = animate(button, {
      width: targetWidth,
      borderRadius: 9999,
      duration: MOTION.duration.morph,
      ease: MOTION.ease.morph,
    })
  }, [status])

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    onClick?.(event)
    if (disabled || event.defaultPrevented || resetting.current) return

    if (status === 'success') {
      reset()
      return
    }

    if (status !== 'idle') return

    const button = buttonRef.current
    if (!button) return

    const computed = window.getComputedStyle(button)
    initialMetrics.current = {
      width: button.getBoundingClientRect().width,
      borderRadius: computed.borderRadius,
      paddingLeft: computed.paddingLeft,
      paddingRight: computed.paddingRight,
    }

    button.style.width = `${initialMetrics.current.width}px`
    setStatus('loading')

    if (prefersReducedMotion()) {
      button.style.width = `${LOADER_SIZE}px`
      button.style.borderRadius = `${LOADER_SIZE / 2}px`
      button.style.paddingLeft = '0px'
      button.style.paddingRight = '0px'
      return
    }

    morphAnimation.current?.cancel()
    morphAnimation.current = animate(button, {
      width: LOADER_SIZE,
      borderRadius: LOADER_SIZE / 2,
      paddingLeft: 0,
      paddingRight: 0,
      duration: MOTION.duration.morph,
      ease: MOTION.ease.morph,
    })
  }

  return (
    <span className="flex min-h-14 w-full justify-center">
      <button
        {...props}
        ref={buttonRef}
        type={type}
        disabled={disabled || status === 'loading'}
        onClick={handleClick}
        aria-busy={status === 'loading'}
        aria-label={
          status === 'loading'
            ? 'Procesando'
            : status === 'success'
              ? `${successLabel}. Haz clic para reiniciar.`
              : props['aria-label']
        }
        title={status === 'success' ? 'Haz clic para reiniciar' : undefined}
        className={cn(
          'group relative inline-flex h-14 shrink-0 items-center justify-center overflow-hidden rounded-xs border px-7 font-sans text-sm font-semibold whitespace-nowrap tracking-[0.01em] transition-[background-color,border-color,color,scale] duration-150 ease-out-strong active:scale-[0.985] disabled:active:scale-100',
          status === 'idle' &&
            'border-[color:var(--hairline-strong)] bg-transparent text-ink hover:[border-color:color-mix(in_srgb,var(--color-ink)_32%,transparent)]',
          status === 'loading' &&
            'cursor-wait border-[color:color-mix(in_srgb,var(--color-violet)_70%,transparent)] bg-transparent text-violet',
          status === 'success' &&
            'border-[color:color-mix(in_srgb,var(--color-mint)_70%,transparent)] bg-transparent text-mint',
          className,
        )}
        data-effect="morph-to-loader"
        data-state={status}
      >
        <span
          aria-hidden={status !== 'idle' || undefined}
          className={cn(
            'inline-flex items-center justify-center gap-2 transition-opacity duration-200 ease-out-strong',
            status === 'idle' ? 'opacity-100' : 'pointer-events-none absolute opacity-0',
          )}
        >
          {children}
        </span>

        <span
          aria-hidden="true"
          className={cn(
            'pointer-events-none absolute inset-0 flex items-center justify-center transition-opacity duration-150 ease-out-strong',
            status === 'loading' ? 'opacity-100' : 'opacity-0',
          )}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className={cn(
              'size-6',
              status === 'loading' &&
                'motion-safe:animate-spin motion-safe:[animation-duration:0.85s]',
            )}
          >
            <circle
              cx="12"
              cy="12"
              r="9"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeOpacity="0.22"
            />
            <path
              d="M21 12a9 9 0 0 0-9-9"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>
        </span>

        <span
          aria-hidden="true"
          className={cn(
            'pointer-events-none absolute inset-0 flex items-center justify-center transition-opacity duration-200 ease-out-strong',
            status === 'success' ? 'opacity-100' : 'opacity-0',
          )}
        >
          <span ref={successContentRef} className="inline-flex items-center justify-center gap-2">
            <svg viewBox="0 0 24 24" fill="none" className="size-5 shrink-0">
              <path
                ref={checkRef}
                d="M4.5 12.5 9.5 17.5 19.5 6.5"
                stroke="currentColor"
                strokeWidth="2.25"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>{successLabel}</span>
          </span>
        </span>

        <span role="status" aria-live="polite" className="sr-only">
          {status === 'loading'
            ? 'Procesando'
            : status === 'success'
              ? `${successLabel}. Haz clic para reiniciar.`
              : ''}
        </span>
      </button>
    </span>
  )
}
