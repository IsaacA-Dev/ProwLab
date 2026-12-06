export { BenefitsSection } from './BenefitsSection'
export { FaqSection } from './FaqSection'
export { FinalCtaSection } from './FinalCtaSection'
export { HeroSection } from './HeroSection'
export { HowItWorksSection } from './HowItWorksSection'
export { ProblemSection } from './ProblemSection'
export { SocialProofSection } from './SocialProofSection'

/**
 * Orden canónico de la landing. La App definitiva consumirá este registro
 * para componer las siete secciones en la secuencia acordada.
 */
export const sectionRegistry = [
  {
    id: 'hero',
    label: 'Hero',
    purpose: 'Promesa visual y primer contacto con el espécimen.',
  },
  {
    id: 'social-proof',
    label: 'Social Proof',
    purpose: 'Métricas, menciones y señales de confianza.',
  },
  {
    id: 'problem',
    label: 'Problem',
    purpose: 'Tensión narrativa: qué falta en el stack actual.',
  },
  {
    id: 'benefits',
    label: 'Benefits',
    purpose: 'Lo que gana quien adopta el catálogo.',
  },
  {
    id: 'how-it-works',
    label: 'How it Works',
    purpose: 'Recorrido del sistema en tres actos.',
  },
  {
    id: 'faq',
    label: 'FAQ',
    purpose: 'Objeciones, detalles técnicos y licencias.',
  },
  {
    id: 'final-cta',
    label: 'Final CTA',
    purpose: 'Última llamada a la acción y cierre de marca.',
  },
] as const

export type SectionId = (typeof sectionRegistry)[number]['id']
