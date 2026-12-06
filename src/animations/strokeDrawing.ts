import { animate, stagger, svg } from 'animejs'
import type { EasingParam, JSAnimation, TargetsParam } from 'animejs'
import { MOTION } from './presets'

export interface DrawStrokeOptions {
  duration?: number
  delay?: number
  /** Retardo incremental entre cada path/stroke dibujable. */
  stagger?: number
  ease?: EasingParam
  autoplay?: boolean
}

/**
 * Dibuja un trazo con la técnica stroke-dashoffset que implementa
 * svg.createDrawable() de Anime.js. Se usa para el check del MorphLoader.
 *
 * Los paths deben usar `fill="none"` y un `stroke` visible.
 */
export function drawStroke(
  targets: TargetsParam,
  options: DrawStrokeOptions = {},
): JSAnimation {
  const {
    duration = MOTION.duration.draw,
    delay = 0,
    stagger: staggerMs = MOTION.stagger.tight,
    ease = MOTION.ease.draw,
    autoplay = true,
  } = options

  return animate(svg.createDrawable(targets), {
    draw: ['0 0', '0 1'],
    duration,
    delay: stagger(staggerMs, { start: delay }),
    ease,
    autoplay,
  })
}
