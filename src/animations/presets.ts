/**
 * Tokens de movimiento compartidos. Mantener los valores aquí evita que cada
 * componente invente duraciones y easings distintos.
 *
 * Criterio: las respuestas de UI viven por debajo de 300 ms; los efectos de
 * laboratorio (liquid, morph, reveal editorial) pueden ser más expresivos,
 * pero con salidas siempre más rápidas que las entradas.
 */
export const MOTION = {
  duration: {
    instant: 140,
    quick: 200,
    base: 320,
    slow: 560,
    draw: 340,
    reveal: 560,
    liquid: 520,
    liquidExit: 380,
    morph: 480,
    morphExit: 300,
  },
  ease: {
    /** Curva fuerte de entrada/salida: responde en el primer frame. */
    enter: 'cubicBezier(0.23, 1, 0.32, 1)',
    exit: 'cubicBezier(0.23, 1, 0.32, 1)',
    /** Cambios de estado sobre elementos que ya están en pantalla. */
    move: 'cubicBezier(0.77, 0, 0.175, 1)',
    draw: 'inOutSine',
    morph: 'cubicBezier(0.77, 0, 0.175, 1)',
    /** Curva orgánica compartida por el fluido y los morphs. */
    organic: 'cubicBezier(0.23, 1, 0.32, 1)',
    liquid: 'cubicBezier(0.23, 1, 0.32, 1)',
    liquidExit: 'cubicBezier(0.77, 0, 0.175, 1)',
    reveal: 'cubicBezier(0.23, 1, 0.32, 1)',
  },
  stagger: {
    tight: 14,
    base: 32,
    loose: 48,
  },
} as const
