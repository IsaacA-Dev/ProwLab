import { animate, stagger } from 'animejs'
import type { EasingParam, JSAnimation, TargetsParam } from 'animejs'
import { MOTION } from './presets'

export type PolygonStaggerOrigin = 'first' | 'center' | 'last' | 'random'

export interface PolygonRevealOptions {
  duration?: number
  delay?: number
  /** Retardo incremental entre polígonos. */
  stagger?: number
  from?: PolygonStaggerOrigin
  ease?: EasingParam
  autoplay?: boolean
}

/**
 * Reveal de Low-Poly: opacidad + escala con stagger.
 *
 * Los polígonos heredan transform-box: fill-box desde styles/index.css para
 * que la escala ocurra desde el centro de cada pieza.
 */
export function staggerPolygons(
  targets: TargetsParam,
  options: PolygonRevealOptions = {},
): JSAnimation {
  const {
    duration = MOTION.duration.base,
    delay = 0,
    stagger: staggerMs = MOTION.stagger.base,
    from = 'center',
    ease = MOTION.ease.enter,
    autoplay = true,
  } = options

  return animate(targets, {
    opacity: [0, 1],
    scale: [0.86, 1],
    duration,
    delay: stagger(staggerMs, { from, start: delay }),
    ease,
    autoplay,
  })
}
