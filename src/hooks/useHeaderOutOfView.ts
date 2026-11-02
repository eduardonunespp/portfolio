import { useIntersecting } from './useIntersecting'

/**
 * True once the site header is fully out of the viewport (false until observed,
 * and where IntersectionObserver is unsupported).
 */
export function useHeaderOutOfView(selector = 'header.site-header'): boolean {
  return !useIntersecting(selector, true)
}
