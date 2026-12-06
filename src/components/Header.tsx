import type { RefObject } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { site } from '../config/site'
import { useScrolledPast } from '../hooks/useScrolledPast'
import { useI18n } from '../i18n/useI18n'
import { navOrder, paths } from '../paths'
import { LangToggle } from './LangToggle'

/** 1px marker at the very top of the page; once it scrolls away the header switches to its compact style. */
export const TOP_SENTINEL = '[data-sentinel="top"]'

interface HeaderProps {
  /** Transparent, white-text header laid over the Home hero (until scrolled). */
  overlay?: boolean
  menu: {
    id: string
    open: boolean
    onOpen: () => void
    buttonRef: RefObject<HTMLButtonElement | null>
  }
}

/** Sticky site header. Desktop: inline nav + PT/EN. Mobile (< 900px): a Menu button opening the panel. */
export function Header({ overlay = false, menu: { id: menuId, open: menuOpen, onOpen, buttonRef } }: HeaderProps) {
  const { t } = useI18n()
  const { pathname } = useLocation()
  const scrolled = useScrolledPast(TOP_SENTINEL)

  return (
    <header className={overlay ? 'site-header site-header--overlay' : 'site-header'} data-scrolled={scrolled}>
      <div className="container site-header__inner">
        <Link to={paths.home} aria-label={t.common.brand.homeAriaLabel} className="site-header__brand">
          <span className="site-header__name">{site.name}</span>
          <span className="site-header__role">{t.common.brand.role}</span>
        </Link>
        <nav aria-label={t.common.nav.ariaLabel} className="site-header__nav">
          <ul>
            {navOrder.map((key) => {
              const path = paths[key]
              // Sub-pages (e.g. /articles/:slug) keep their section active.
              const active = pathname === path || (path !== '/' && pathname.startsWith(`${path}/`))
              return (
                <li key={key}>
                  {active && <span aria-hidden="true" className="dot" />}
                  <NavLink className="navlink" to={path} end={path === '/'}>
                    {t.common.nav.items[key]}
                  </NavLink>
                </li>
              )
            })}
            <li>
              <LangToggle className="navlink lang-toggle" />
            </li>
          </ul>
        </nav>
        <button
          ref={buttonRef}
          type="button"
          className="site-header__menu"
          aria-label={t.common.quickNav.openMenu}
          aria-expanded={menuOpen}
          aria-controls={menuId}
          onClick={onOpen}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>
      </div>
    </header>
  )
}
