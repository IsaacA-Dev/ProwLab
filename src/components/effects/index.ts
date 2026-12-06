export { GlowBorder } from './GlowBorder'
export { LiquidFill } from './LiquidFill'
export { MorphToLoader } from './MorphToLoader'
export { Ripple } from './Ripple'
export { Shine } from './Shine'

export type { GlowBorderProps, GlowColor } from './GlowBorder'
export type { LiquidFillProps } from './LiquidFill'
export type { MorphStatus, MorphToLoaderProps } from './MorphToLoader'
export type { RippleColor, RippleProps } from './Ripple'
export type { ShineProps } from './Shine'

/** Catálogo de micro-interacciones disponibles en el sandbox. */
export const effectCatalog = [
  {
    id: 'liquid-fill',
    name: 'Liquid Fill',
    file: 'LiquidFill.tsx',
    trigger: 'Hover · focus',
    status: 'live',
  },
  {
    id: 'glow-border',
    name: 'Glow Border',
    file: 'GlowBorder.tsx',
    trigger: 'Pointer move',
    status: 'live',
  },
  {
    id: 'shine',
    name: 'Shine',
    file: 'Shine.tsx',
    trigger: 'Hover · pulse',
    status: 'live',
  },
  {
    id: 'ripple',
    name: 'Ripple',
    file: 'Ripple.tsx',
    trigger: 'Click · keyboard',
    status: 'live',
  },
  {
    id: 'morph-to-loader',
    name: 'Morph to Loader',
    file: 'MorphToLoader.tsx',
    trigger: 'Click',
    status: 'live',
  },
] as const

export type EffectId = (typeof effectCatalog)[number]['id']
