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
    morph: 1200,
  },
  ease: {
    enter: 'outExpo',
    exit: 'inQuad',
    move: 'inOutCubic',
    draw: 'inOutSine',
    morph: 'inOutQuart',
  },
  stagger: {
    tight: 14,
    base: 32,
    loose: 64,
  },
} as const
