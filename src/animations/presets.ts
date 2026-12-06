/**
 * Tokens de movimiento compartidos. Mantener los valores aquí evita que cada
 * componente invente duraciones y easings distintos.
 */
export const MOTION = {
  duration: {
    instant: 160,
    quick: 280,
    base: 520,
    slow: 960,
    draw: 1800,
    reveal: 1150,
    liquid: 760,
    morph: 620,
  },
  ease: {
    enter: 'outExpo',
    exit: 'inQuad',
    move: 'inOutCubic',
    draw: 'inOutSine',
    morph: 'inOutQuart',
    /** Curva orgánica compartida por el fluido y los morphs. */
    organic: 'cubicBezier(0.22, 1, 0.36, 1)',
    liquid: 'cubicBezier(0.22, 1, 0.36, 1)',
    reveal: 'outExpo',
  },
  stagger: {
    tight: 14,
    base: 32,
    loose: 64,
  },
} as const
