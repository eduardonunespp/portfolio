import { useEffect, useState } from 'react'

/**
 * Whether the element matching `selector` has been scrolled past (it sits above the viewport).
 * One IntersectionObserver, no scroll listeners; false until observed and where unsupported.
 */
export function useScrolledPast(selector: string): boolean {
  const [past, setPast] = useState(false)

  useEffect(() => {
    const target = document.querySelector(selector)
    if (!target || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(
      ([entry]) => setPast(!entry.isIntersecting && entry.boundingClientRect.top < 0),
      { threshold: 0 },
    )
    observer.observe(target)
    return () => observer.disconnect()
  }, [selector])

  return past
}
