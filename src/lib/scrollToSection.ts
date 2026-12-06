import { prefersReducedMotion } from '../animations'

/**
 * Desplaza la página hasta una sección compensando la navbar fija.
 * Mantiene el hash sin provocar un segundo salto nativo.
 */
export function scrollToSection(id: string, offset = 16) {
  const target = document.getElementById(id)
  if (!target) return

  const headerHeight = document.querySelector('header')?.getBoundingClientRect().height ?? 0
  const top = window.scrollY + target.getBoundingClientRect().top - headerHeight - offset

  window.scrollTo({
    top: Math.max(0, top),
    behavior: prefersReducedMotion() ? 'auto' : 'smooth',
  })

  window.history.replaceState(null, '', `#${id}`)
}
