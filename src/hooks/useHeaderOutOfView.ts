import { useEffect, useState } from 'react'

/**
 * True once the element matching `selector` is fully out of the viewport.
 * Uses IntersectionObserver (no per-frame scroll listeners); stays false where it is unsupported.
 */
export function useHeaderOutOfView(selector = 'header.site-header'): boolean {
  const [outOfView, setOutOfView] = useState(false)

  useEffect(() => {
    const target = document.querySelector(selector)
    if (!target || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(([entry]) => setOutOfView(!entry.isIntersecting), {
      threshold: 0,
    })
    observer.observe(target)
    return () => observer.disconnect()
  }, [selector])

  return outOfView
}
