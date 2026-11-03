import { useEffect, useState } from 'react'

type Mode = 'intersecting' | 'above'

/** One IntersectionObserver on `selector` (no scroll listeners); `initial` until the first observation. */
function useObserved(selector: string, mode: Mode, initial: boolean): boolean {
  const [value, setValue] = useState(initial)

  useEffect(() => {
    const target = document.querySelector(selector)
    if (!target || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(
      ([entry]) =>
        setValue(mode === 'intersecting' ? entry.isIntersecting : !entry.isIntersecting && entry.boundingClientRect.top < 0),
      { threshold: 0 },
    )
    observer.observe(target)
    return () => observer.disconnect()
  }, [selector, mode])

  return value
}

/** Whether the element matching `selector` currently intersects the viewport. */
export function useIntersecting(selector: string, initial: boolean): boolean {
  return useObserved(selector, 'intersecting', initial)
}

/** Whether the element matching `selector` has been scrolled past (it is above the viewport). */
export function useScrolledPast(selector: string): boolean {
  return useObserved(selector, 'above', false)
}
