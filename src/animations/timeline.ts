import { createTimeline } from 'animejs'
import type { TimelineParams } from 'animejs'
import { MOTION } from './presets'

/**
 * Crea una timeline con los defaults de ProwLab. Las secciones y componentes
 * añaden pasos con .add(), .set(), .label() y .call().
 */
export function createMotionTimeline(params: TimelineParams = {}) {
  const { defaults, ...rest } = params

  return createTimeline({
    ...rest,
    defaults: {
      duration: MOTION.duration.base,
      ease: MOTION.ease.enter,
      ...defaults,
    },
  })
}
