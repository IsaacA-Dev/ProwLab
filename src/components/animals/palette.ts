/**
 * Paleta de fauna. Los tonos base vienen de Escama Cyber; las variantes
 * profundas existen solo para dar volumen a las facetas Low-Poly.
 */
export const ANIMAL_COLORS = {
  obsidian: '#090B10',
  mint: '#00DC82',
  mintDeep: '#0A8F5C',
  mintShadow: '#075B3D',
  petrol: '#0D3B2E',
  petrolDeep: '#061F18',
  ultraviolet: '#A855F7',
  ultravioletDeep: '#6D28D9',
  white: '#FFFFFF',
} as const

export type AnimalColor = (typeof ANIMAL_COLORS)[keyof typeof ANIMAL_COLORS]
