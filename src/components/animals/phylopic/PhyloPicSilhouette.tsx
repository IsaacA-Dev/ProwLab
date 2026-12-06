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

function silhouetteLabel(asset: PhyloPicAsset): string {
  return `Silueta de ${asset.commonName} (${asset.scientificName})`
}

/**
 * Silueta PhyloPic editorial.
 *
 * El SVG local se usa como CSS mask sobre capas de gradiente, lo que permite
 * duotono, aura y sheen sin inyectar markup remoto ni recurrir a rásters.
 * La animación se orquesta con Anime.js 5 y se desactiva con reduced motion.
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
  const parallaxRef = useRef<HTMLDivElement>(null)
  const motionRef = useRef<HTMLDivElement>(null)
  const glowRef = useRef<HTMLDivElement>(null)
  const revealAnimation = useRef<JSAnimation | null>(null)
  const glowAnimation = useRef<JSAnimation | null>(null)
  const pulseAnimation = useRef<JSAnimation | null>(null)
  const src = phyloPicAssetUrl(asset)
  const decorative = alt === ''
  const maskVariables = {
    '--phylopic-src': `url("${src}")`,
  } as CSSProperties

  useEffect(() => {
    const node = parallaxRef.current
    if (!node || !parallax || prefersReducedMotion()) return

    let frame = 0
    const update = () => {
      frame = 0
      // Se mide el figure padre (sin transform) para evitar feedback entre el
      // rect transformado y el nuevo valor de paralaje.
      const host = node.parentElement ?? node
      const rect = host.getBoundingClientRect()
      const viewportCenter = window.innerHeight / 2
      const elementCenter = rect.top + rect.height / 2
      const travel = viewportCenter + rect.height / 2
      const ratio = Math.max(-1, Math.min(1, (elementCenter - viewportCenter) / travel))
      node.style.setProperty('--phylopic-parallax', `${(ratio * parallax).toFixed(2)}px`)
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
  }, [parallax])

  useEffect(() => {
    const node = motionRef.current
    const glow = glowRef.current
    if (!node || !glow) return

    revealAnimation.current?.cancel()
    glowAnimation.current?.cancel()
    revealAnimation.current = null
    glowAnimation.current = null

    if (!reveal) {
      node.style.opacity = '0'
      node.style.clipPath = 'inset(100% 0 0 0)'
      node.style.transform = 'scale(0.965)'
      glow.style.opacity = '0'
      return
    }

    if (prefersReducedMotion()) {
      node.style.opacity = '1'
      node.style.clipPath = 'inset(0% 0 0 0)'
      node.style.transform = 'scale(1)'
      glow.style.opacity = '1'
      return
    }

    node.style.opacity = '0'
    node.style.clipPath = 'inset(100% 0 0 0)'
    node.style.transform = 'scale(0.965)'
    glow.style.opacity = '0'

    revealAnimation.current = animate(node, {
      opacity: [0, 1],
      clipPath: ['inset(100% 0 0 0)', 'inset(0% 0 0 0)'],
      scale: [0.965, 1],
      duration: MOTION.duration.reveal,
      delay: revealDelay,
      ease: MOTION.ease.reveal,
    })
    glowAnimation.current = animate(glow, {
      opacity: [0, 1],
      duration: MOTION.duration.reveal,
      delay: revealDelay,
      ease: MOTION.ease.reveal,
    })

    return () => {
      revealAnimation.current?.cancel()
      glowAnimation.current?.cancel()
      revealAnimation.current = null
      glowAnimation.current = null
    }
  }, [reveal, revealDelay])

  useEffect(() => {
    const node = motionRef.current
    if (!node || !reveal || !pulseKey || prefersReducedMotion()) return

    pulseAnimation.current?.cancel()
    pulseAnimation.current = animate(node, {
      scale: [1, 1.035, 1],
      duration: 780,
      ease: 'inOutQuad',
    })

    return () => {
      pulseAnimation.current?.cancel()
      pulseAnimation.current = null
    }
  }, [pulseKey, reveal])

  return (
    <figure
      className={cn('phylopic-figure m-0 flex flex-col', className)}
      data-phylopic={asset.slug}
    >
      <div
        ref={parallaxRef}
        role={decorative ? undefined : 'img'}
        aria-label={decorative ? undefined : (alt ?? silhouetteLabel(asset))}
        aria-hidden={decorative || undefined}
        className={cn(
          'phylopic-stage relative isolate h-full w-full overflow-hidden',
          interactive && 'phylopic-interactive',
          stageClassName,
        )}
        style={{
          ...maskVariables,
          transform: 'translate3d(0, var(--phylopic-parallax, 0px), 0)',
        }}
      >
        {ghost ? (
          <div
            aria-hidden="true"
            className="phylopic-ghost phylopic-mask absolute inset-0 translate-x-[3%] -translate-y-[2%] scale-[1.02] opacity-25"
            style={{ backgroundColor: 'var(--color-ultraviolet)' }}
          />
        ) : null}

        <div
          ref={glowRef}
          aria-hidden="true"
          className="phylopic-glow absolute inset-0 scale-[1.02] transform-gpu"
          style={{ filter: 'blur(26px)' }}
        >
          <div
            className={cn(
              'phylopic-mask absolute inset-0',
              variant === 'ink' ? 'bg-pure-white' : TONE_CLASS[tone],
            )}
            style={{ opacity: variant === 'ghost' ? 0.12 : 0.34 }}
          />
        </div>

        <div
          ref={motionRef}
          className="phylopic-motion absolute inset-0 origin-center will-change-transform"
        >
          <div
            aria-hidden="true"
            className={cn(
              'phylopic-rim phylopic-mask absolute inset-0 scale-[1.012]',
              variant === 'ink' ? 'bg-pure-white/80' : TONE_CLASS[tone],
            )}
          />

          <div
            className={cn(
              'phylopic-fill phylopic-mask absolute inset-0',
              variant === 'ink'
                ? 'bg-pure-white'
                : variant === 'ghost'
                  ? 'bg-pure-white/20'
                  : TONE_CLASS[tone],
            )}
          />

          <div aria-hidden="true" className="phylopic-sheen phylopic-mask absolute inset-0" />
          <div aria-hidden="true" className="phylopic-grain phylopic-mask absolute inset-0" />
        </div>

        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-pure-white/20 to-transparent"
        />
      </div>

      {showAttribution ? (
        <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 font-mono text-[8px] uppercase tracking-[0.14em] text-pure-white/35">
          <a
            href={asset.sourceUrl}
            target="_blank"
            rel="noreferrer"
            className="transition-colors duration-200 hover:text-pure-white/70"
          >
            {asset.attribution} · PhyloPic
          </a>
          <a
            href={asset.license.url}
            target="_blank"
            rel="noreferrer"
            className="text-neon-mint/70 transition-colors duration-200 hover:text-neon-mint"
          >
            {asset.license.name}
          </a>
        </figcaption>
      ) : null}
    </figure>
  )
}
