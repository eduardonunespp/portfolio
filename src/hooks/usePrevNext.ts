import { matchPath, useLocation } from 'react-router-dom'
import { paths, type PageKey } from '../paths'
import { routes } from '../routes'

export interface PageStep {
  key: PageKey
  path: string
}

const keyByPath = new Map(Object.entries(paths).map(([key, path]) => [path, key as PageKey]))

/** Page order = route order in src/routes.tsx. */
const order: PageStep[] = routes.flatMap((r) => {
  const key = keyByPath.get(r.path)
  return key ? [{ key, path: r.path }] : []
})

/** Previous / next page around the current route (no wrap-around: null at the ends). */
export function usePrevNext(): { prev: PageStep | null; next: PageStep | null } {
  const { pathname } = useLocation()
  const i = order.findIndex((step) => matchPath({ path: step.path, end: true }, pathname))
  if (i === -1) return { prev: null, next: null }
  return { prev: order[i - 1] ?? null, next: order[i + 1] ?? null }
}
