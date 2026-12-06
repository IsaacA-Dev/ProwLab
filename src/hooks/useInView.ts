import { useEffect, useRef, useState } from 'react'

interface InViewOptions {
  threshold?: number
  rootMargin?: string
  once?: boolean
}

/**
 * Observa un contenedor y expone cuándo entra al viewport.
 * Se usa para montar las animaciones de fauna en el momento justo.
 */
export function useInView<T extends Element>({
  threshold = 0.2,
  rootMargin = '0px 0px -12% 0px',
  once = true,
}: InViewOptions = {}) {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(
    () => typeof IntersectionObserver === 'undefined',
  )

  useEffect(() => {
    const node = ref.current
    if (!node || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0]
        if (!entry) return

        if (entry.isIntersecting) {
          setInView(true)
          if (once) observer.disconnect()
        } else if (!once) {
          setInView(false)
        }
      },
      { threshold, rootMargin },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [once, rootMargin, threshold])

  return { ref, inView }
}
