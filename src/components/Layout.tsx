import { useCallback, useEffect, useId, useRef, useState } from 'react'
import { matchPath, Outlet, useLocation } from 'react-router-dom'
import { routes } from '../routes'
import { Footer } from './Footer'
import { Header } from './Header'
import { MenuPanel } from './MenuPanel'
import { PageArrows } from './PageArrows'
import { ScrollManager } from './ScrollManager'
import { SkipLink } from './SkipLink'

/**
 * Page frame: theme wrapper, scroll sentinels, skip link, sticky header, <main>, footer,
 * menu panel and prev/next arrows. Theme comes from src/routes.tsx.
 */
export function Layout() {
  const { pathname } = useLocation()
  const route = routes.find((r) => matchPath({ path: r.path, end: true }, pathname))
  const theme = route?.theme ?? 'light'

  const menuId = useId()
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [prevPath, setPrevPath] = useState(pathname)
  const openMenu = useCallback(() => setMenuOpen(true), [])
  const closeMenu = useCallback(() => setMenuOpen(false), [])

  // Close the menu on route change (render-time adjustment; no focus restore).
  if (prevPath !== pathname) {
    setPrevPath(pathname)
    setMenuOpen(false)
  }

  useEffect(() => {
    document.body.dataset.theme = theme
  }, [theme])

  return (
    <div className="pf" id="topo" data-theme={theme}>
      <div className="sentinel sentinel--top" data-sentinel="top" aria-hidden="true" />
      <div className="sentinel sentinel--fold" data-sentinel="fold" aria-hidden="true" />
      <ScrollManager />
      <SkipLink />
      <Header
        overlay={route?.header === 'overlay'}
        menu={{ id: menuId, open: menuOpen, onOpen: openMenu, buttonRef: menuButtonRef }}
      />
      <main id="conteudo" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
      {/* Outside the header: its backdrop-filter would become the panel's containing block. */}
      <MenuPanel id={menuId} open={menuOpen} onClose={closeMenu} returnFocusRef={menuButtonRef} />
      <PageArrows />
    </div>
  )
}
