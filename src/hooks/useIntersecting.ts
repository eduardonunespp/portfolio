import { useEffect, useState } from 'react'

/**
 * Whether the element matching `selector` currently intersects the viewport.
 * One IntersectionObserver, no scroll listeners. `initial` is used until the first
 * observation (and forever where IntersectionObserver is unsupported).
 */
export function useIntersecting(selector: string, initial: boolean): boolean {
  const [intersecting, setIntersecting] = useState(initial)

  useEffect(() => {
    const target = document.querySelector(selector)
    if (!target || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(([entry]) => setIntersecting(entry.isIntersecting), {
      threshold: 0,
    })
    observer.observe(target)
    return () => observer.disconnect()
  }, [selector])

  return intersecting
}
