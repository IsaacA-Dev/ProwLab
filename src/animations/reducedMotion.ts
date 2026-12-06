/**
 * Anime.js no consulta prefers-reduced-motion automáticamente. Cada componente
 * que cree animaciones debe comprobar esta función y, si es true, establecer
 * el estado final sin reproducir la timeline.
 */
export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false
  }

  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}
