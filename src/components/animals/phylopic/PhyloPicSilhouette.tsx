import { animate } from 'animejs'
import type { JSAnimation } from 'animejs'
import { useEffect, useRef } from 'react'
import type { CSSProperties } from 'react'
import { MOTION, prefersReducedMotion } from '../../../animations'
import { cn } from '../../../lib/cn'
import { phyloPicAssetUrl } from './manifest'
import type { PhyloPicAsset } from './manifest'

export type SilhouetteTone = 'mint' | 'ultraviolet' | 'chrome'
export type SilhouetteVariant = 'duotone' | 'ink' | 'ghost'

export interface PhyloPicSilhouetteProps {
  asset: PhyloPicAsset
  /** Si se omite, la silueta se considera decorativa. */
  alt?: string
  className?: string
  /** Contenedor interior donde vive la máscara; útil para fijar alto/aspecto. */
  stageClassName?: string
  tone?: SilhouetteTone
  variant?: SilhouetteVariant
  /** Muestra autor + licencia bajo la figura. */
  showAttribution?: boolean
  /** Dispara el reveal editorial; las secciones lo conectan a IntersectionObserver. */
  reveal?: boolean
  /** Retardo del reveal para escalonar galerías. */
  revealDelay?: number
  /** Cambia para reanimar un pulso breve sobre la silueta ya revelada. */
  pulseKey?: number
  /** Hover/focus con sheen y escala contenida. */
  interactive?: boolean
  /** Desplazamiento vertical suave en píxeles, ligado al scroll. */
  parallax?: number
  /** Copia fantasma offset para composiciones editoriales. */
  ghost?: boolean
}

const TONE_CLASS: Record<SilhouetteTone, string> = {
  mint: 'phylopic-tone-mint',
  ultraviolet: 'phylopic-tone-ultraviolet',
  chrome: 'phylopic-tone-chrome',
}

/**
 * Rim de 1 px: una copia de la misma máscara a scale(1.003). Nunca se usa
 * sombra difusa ni desenfoque. El acento se mantiene contenido en reposo y
 * solo sube de presencia al pulsar o al interactuar con la lámina.
 */
const TONE_RIM: Record<SilhouetteTone, { base: string; accent: string }> = {
  mint: {
    base: 'color-mix(in srgb, var(--color-mint) 42%, transparent)',
    accent: 'color-mix(in srgb, var(--color-mint) 82%, transparent)',
  },
  ultraviolet: {
    base: 'color-mix(in srgb, var(--color-violet) 42%, transparent)',
    accent: 'color-mix(in srgb, var(--color-violet) 82%, transparent)',
  },
  chrome: {
    base: 'color-mix(in srgb, var(--color-ink) 40%, transparent)',
    accent: 'color-mix(in srgb, var(--color-mint) 70%, transparent)',
  },
}

function silhouetteLabel(asset: PhyloPicAsset): string {
  return `Silueta de ${asset.commonName} (${asset.scientificName})`
}

/** Lee la escala actual para que un pulso reemplazado no salte a 1. */
function readScale(node: HTMLElement): number {
  const transform = window.getComputedStyle(node).transform
  if (!transform || transform === 'none') return 1

  try {
    return new DOMMatrixReadOnly(transform).a || 1
  } catch {
    return 1
  }
}

/**
 * Silueta PhyloPic editorial.
 *
 * El SVG local se usa como CSS mask sobre capas de gradiente, lo que permite
 * duotono, rim de 1 px y sheen sin inyectar markup remoto ni recurrir a rásters.
 *
 * Contrato de capas:
 *   .phylopic-stage   → plano de scroll/parallax (transform solo aquí)
 *     .phylopic-motion → reveal + pulso Anime.js (transform, opacity, clip-path)
 *       .phylopic-rim  → borde de 1 px, copia de la máscara
 *       .phylopic-fill → relleno duotono
 *       .phylopic-sheen → haz de 18 % al hover/focus
 */
export function PhyloPicSilhouette({
  asset,
  alt,
  className,
  stageClassName,
  tone = 'mint',
  variant = 'duotone',
  showAttribution = false,
  reveal = true,
  revealDelay = 0,
  pulseKey = 0,
  interactive = false,
  parallax = 0,
  ghost = false,
}: PhyloPicSilhouetteProps) {
  const motionRef = useRef<HTMLDivElement>(null)
  const rimAccentRef = useRef<HTMLDivElement>(null)
  const revealAnimation = useRef<JSAnimation | null>(null)
  const pulseAnimation = useRef<JSAnimation | null>(null)
  const src = phyloPicAssetUrl(asset)
  const decorative = alt === ''
  const rim = variant === 'ink'
    ? {
        base: 'color-mix(in srgb, var(--color-ink) 40%, transparent)',
        accent: 'color-mix(in srgb, var(--color-mint) 70%, transparent)',
      }
    : TONE_RIM[tone]

  const stageVariables = {
    '--phylopic-src': `url("${src}")`,
    ...(parallax !== 0 ? { '--phylopic-drift': `${parallax}px` } : {}),
  } as CSSProperties

  /**
   * El parallax es puramente CSS: el transform se aplica al plano exterior
   * (.phylopic-stage) y Anime.js conserva el plano interior (.phylopic-motion)
   * para el reveal y el pulso. Cero listeners de scroll y cero conflicto.
   */
  useEffect(() => {
    const node = motionRef.current
    if (!node) return

    revealAnimation.current?.cancel()
    revealAnimation.current = null

    if (prefersReducedMotion()) {
      node.style.opacity = '1'
      node.style.clipPath = 'none'
      node.style.transform = 'none'
      return
    }

    if (!reveal) {
      node.style.opacity = '0'
      node.style.clipPath = 'inset(100% 0 0 0)'
      node.style.transform = 'scale(0.985)'
      return
    }

    node.style.opacity = '0'
    node.style.clipPath = 'inset(100% 0 0 0)'
    node.style.transform = 'scale(0.985)'

    revealAnimation.current = animate(node, {
      opacity: [0, 1],
      clipPath: ['inset(100% 0 0 0)', 'inset(0% 0 0 0)'],
      scale: [0.985, 1],
      duration: MOTION.duration.reveal,
      delay: revealDelay,
      ease: MOTION.ease.reveal,
    })

    return () => {
      revealAnimation.current?.cancel()
      revealAnimation.current = null
    }
  }, [reveal, revealDelay])

  useEffect(() => {
    const node = motionRef.current
    if (!node || !reveal || !pulseKey || prefersReducedMotion()) return

    const accent = rimAccentRef.current

    // Reemplazo limpio: el pulso nuevo arranca desde la escala visible del
    // anterior y vuelve a 1, sin resetear a seco ni parpadear.
    const from = readScale(node)
    const peak = Math.max(1.03, from + 0.004)

    pulseAnimation.current?.cancel()
    accent?.setAttribute('data-pulsing', 'true')
    pulseAnimation.current = animate(node, {
      scale: [from, peak, 1],
      duration: 420,
      ease: MOTION.ease.move,
      onComplete: () => accent?.removeAttribute('data-pulsing'),
    })

    return () => {
      pulseAnimation.current?.cancel()
      pulseAnimation.current = null
      accent?.removeAttribute('data-pulsing')
    }
  }, [pulseKey, reveal])

  return (
    <figure
      className={cn(
        'phylopic-figure group group/phylopic m-0 flex min-w-0 flex-col',
        interactive && 'phylopic-interactive',
        className,
      )}
      data-phylopic={asset.slug}
      data-tone={tone}
    >
      <div
        role={decorative ? undefined : 'img'}
        aria-label={decorative ? undefined : (alt ?? silhouetteLabel(asset))}
        aria-hidden={decorative || undefined}
        className={cn(
          'phylopic-stage relative isolate h-full w-full overflow-hidden',
          parallax !== 0 && 'phylopic-scroll-plane',
          stageClassName,
        )}
        style={stageVariables}
      >
        {ghost ? (
          <div
            aria-hidden="true"
            className="phylopic-ghost phylopic-mask pointer-events-none absolute inset-0 translate-x-[2%] -translate-y-[2%] scale-[1.02]"
            style={{ backgroundColor: 'var(--color-petrol)', opacity: 0.14 }}
          />
        ) : null}

        <div
          ref={motionRef}
          className="phylopic-motion absolute inset-0 origin-center"
        >
          {variant !== 'ghost' ? (
            <>
              <div
                aria-hidden="true"
                className={cn(
                  'phylopic-rim phylopic-mask pointer-events-none absolute inset-0 scale-[1.003] transition-[scale] duration-200 ease-out-strong',
                  interactive &&
                    'group-hover/phylopic:scale-[1.017] group-focus-within/phylopic:scale-[1.017]',
                )}
                style={{ backgroundColor: rim.base }}
              />

              <div
                ref={rimAccentRef}
                aria-hidden="true"
                className={cn(
                  'phylopic-rim-accent phylopic-mask pointer-events-none absolute inset-0 scale-[1.003] opacity-0 transition-[opacity,scale] duration-200 ease-out-strong',
                  'data-[pulsing=true]:opacity-60',
                  interactive &&
                    'group-hover:opacity-40 group-focus-within:opacity-60 group-hover/phylopic:scale-[1.017] group-focus-within/phylopic:scale-[1.017]',
                )}
                style={{ backgroundColor: rim.accent }}
              />
            </>
          ) : null}

          <div
            aria-hidden="true"
            className={cn(
              'phylopic-fill phylopic-mask absolute inset-0',
              variant === 'ink'
                ? 'bg-ink'
                : variant === 'ghost'
                  ? 'bg-petrol'
                  : TONE_CLASS[tone],
            )}
            style={variant === 'ghost' ? { opacity: 0.14 } : undefined}
          />

          <div
            aria-hidden="true"
            className="phylopic-sheen phylopic-mask pointer-events-none absolute inset-0"
          />
        </div>
      </div>

      {showAttribution ? (
        <figcaption className="mt-2 flex flex-wrap items-center justify-between gap-x-4 font-mono text-[11px] leading-4 tracking-[0.08em] text-ink-meta-text">
          <a
            href={asset.sourceUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 items-center transition-colors duration-200 hover:text-ink focus-visible:text-ink"
          >
            {asset.attribution} · PhyloPic
          </a>
          <a
            href={asset.license.url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 items-center transition-colors duration-200 hover:text-mint focus-visible:text-mint"
          >
            {asset.license.name}
          </a>
        </figcaption>
      ) : null}
    </figure>
  )
}
