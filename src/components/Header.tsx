import { Link, NavLink, useLocation } from 'react-router-dom'
import { useI18n } from '../i18n/useI18n'
import { htmlLang } from '../i18n/types'
import { navOrder, paths } from '../paths'
import { site } from '../config/site'

interface HeaderProps {
  /** Transparent, white-text header laid over the Home hero. */
  overlay?: boolean
}

export function Header({ overlay = false }: HeaderProps) {
  const { t, lang, setLang } = useI18n()
  const { pathname } = useLocation()
  const nextLang = lang === 'en' ? 'pt' : 'en'

  return (
    <header className={overlay ? 'site-header site-header--overlay' : 'site-header'}>
      <div className="container site-header__inner">
        <Link to={paths.home} aria-label={t.common.brand.homeAriaLabel} className="site-header__brand">
          <span className="site-header__name">{site.name}</span>
          <span className="site-header__role">{t.common.brand.role}</span>
        </Link>
        <nav aria-label={t.common.nav.ariaLabel} className="site-header__nav">
          <ul>
            {navOrder.map((key) => {
              const path = paths[key]
              const active = pathname === path
              return (
                <li key={key}>
                  {active && <span aria-hidden="true" className="dot" />}
                  <NavLink className="navlink" to={path} end>
                    {t.common.nav.items[key]}
                  </NavLink>
                </li>
              )
            })}
            <li>
              <button
                type="button"
                className="navlink lang-toggle"
                lang={htmlLang[nextLang]}
                aria-label={t.common.langToggle.ariaLabel}
                onClick={() => setLang(nextLang)}
              >
                {t.common.langToggle.label}
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}
