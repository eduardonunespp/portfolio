import { Link } from 'react-router-dom'
import { useI18n } from '../i18n/useI18n'
import { navOrder, paths } from '../paths'
import { externalLinkProps, site, whatsappHref } from '../config/site'

const YEAR = new Date().getFullYear()

/** Footer; its colors are the inverse of the page theme (see global.css). */
export function Footer() {
  const { t, lang } = useI18n()
  const social = [
    { label: t.common.social.github, href: site.github.href },
    { label: t.common.social.linkedin, href: site.linkedin.href },
    { label: t.common.social.whatsapp, href: whatsappHref(lang) },
  ]

  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div className="site-footer__grid">
          <div className="site-footer__brand">
            <p className="site-footer__name">{site.name}</p>
            <p className="site-footer__tagline">{t.common.footer.tagline}</p>
          </div>
          <nav aria-label={t.common.footer.navAriaLabel}>
            <h2 className="label">{t.common.footer.pagesHeading}</h2>
            <ul>
              {navOrder.map((key) => (
                <li key={key}>
                  <Link className="navlink" to={paths[key]}>
                    {t.common.nav.items[key]}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <h2 className="label">{t.common.footer.socialHeading}</h2>
            <ul>
              {social.map((item) => (
                <li key={item.label}>
                  <a className="navlink" href={item.href} {...externalLinkProps(item.href)}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="site-footer__bottom">
          <p>{t.common.footer.copyright(YEAR)}</p>
          <Link className="ulink" to="#topo">
            {t.common.footer.backToTop}
          </Link>
        </div>
      </div>
    </footer>
  )
}
