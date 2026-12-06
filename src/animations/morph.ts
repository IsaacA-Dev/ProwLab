import { animate, svg } from 'animejs'
import type { EasingParam, JSAnimation, TargetsParam } from 'animejs'
import { MOTION } from './presets'

export interface MorphOptions {
  duration?: number
  ease?: EasingParam
  /** Precisión del muestreo de curvas; menor = más puntos intermedios. */
  precision?: number
  autoplay?: boolean
}

/**
 * Morph entre dos paths SVG usando svg.morphTo() de Anime.js.
 *
 * Ambos paths deben ser compatibles (mismo comando inicial y cantidad de
 * puntos); de lo contrario, normalizar la geometría antes de animar.
 */
export function morphPaths(
  source: TargetsParam,
  target: TargetsParam,
  options: MorphOptions = {},
): JSAnimation {
  const {
    duration = MOTION.duration.morph,
    ease = MOTION.ease.morph,
    precision = 0.1,
    autoplay = true,
  } = options

  return animate(source, {
    d: svg.morphTo(target, precision),
    duration,
    ease,
    autoplay,
  })
}
