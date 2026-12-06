export { GlowBorder } from './GlowBorder'
export { LiquidFill } from './LiquidFill'
export { MorphToLoader } from './MorphToLoader'
export { Ripple } from './Ripple'
export { Shine } from './Shine'

export type { GlowBorderProps } from './GlowBorder'
export type { LiquidFillProps } from './LiquidFill'
export type { MorphToLoaderProps } from './MorphToLoader'
export type { RippleProps } from './Ripple'
export type { ShineProps } from './Shine'

/** Contrato de catálogo; la UI se implementará tras la aprobación. */
export const effectCatalog = [
  {
    id: 'liquid-fill',
    name: 'Liquid Fill',
    file: 'LiquidFill.tsx',
    status: 'API reservada',
  },
  {
    id: 'glow-border',
    name: 'Glow Border',
    file: 'GlowBorder.tsx',
    status: 'API reservada',
  },
  {
    id: 'shine',
    name: 'Shine',
    file: 'Shine.tsx',
    status: 'API reservada',
  },
  {
    id: 'ripple',
    name: 'Ripple',
    file: 'Ripple.tsx',
    status: 'API reservada',
  },
  {
    id: 'morph-to-loader',
    name: 'Morph to Loader',
    file: 'MorphToLoader.tsx',
    status: 'API reservada',
  },
] as const

export type EffectId = (typeof effectCatalog)[number]['id']
