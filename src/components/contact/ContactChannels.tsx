import { useId } from 'react'
import { emailHref, externalLinkProps, site, whatsappHref } from '../../config/site'
import { useI18n } from '../../i18n/useI18n'

/** "Or reach out directly" list of contact channels from src/config/site.ts. */
export function ContactChannels() {
  const { t, lang } = useI18n()
  const headingId = useId()

  const channels = [
    { label: t.common.social.email, display: site.email, href: emailHref },
    { label: t.common.social.whatsapp, display: site.whatsapp.display, href: whatsappHref(lang) },
    { label: t.common.social.linkedin, display: site.linkedin.display, href: site.linkedin.href },
    { label: t.common.social.github, display: site.github.display, href: site.github.href },
  ]

  return (
    <aside aria-labelledby={headingId} className="contact-channels">
      <h2 id={headingId} className="contact-channels__heading">
        {t.contact.directHeading}
      </h2>
      <address>
        <ul>
          {channels.map((c) => (
            <li key={c.label}>
              <a className="contact-row" href={c.href} {...externalLinkProps(c.href)}>
                <span>{c.label}</span>
                <span className="contact-row__value">{c.display}</span>
              </a>
            </li>
          ))}
        </ul>
      </address>
    </aside>
  )
}
