import { useEffect } from 'react'
import { matchPath, Outlet, useLocation } from 'react-router-dom'
import { routes } from '../routes'
import { FloatingNav } from './FloatingNav'
import { Footer } from './Footer'
import { Header } from './Header'
import { PageArrows } from './PageArrows'
import { ScrollManager } from './ScrollManager'
import { SkipLink } from './SkipLink'

/** Page frame: theme wrapper, skip link, header, <main>, footer, floating nav, prev/next arrows. Theme comes from src/routes.tsx. */
export function Layout() {
  const { pathname } = useLocation()
  const route = routes.find((r) => matchPath({ path: r.path, end: true }, pathname))
  const theme = route?.theme ?? 'light'

  useEffect(() => {
    document.body.dataset.theme = theme
  }, [theme])

  return (
    <div className="pf" id="topo" data-theme={theme}>
      <ScrollManager />
      <SkipLink />
      <Header overlay={route?.header === 'overlay'} />
      <main id="conteudo" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
      <FloatingNav />
      <PageArrows />
    </div>
  )
}
