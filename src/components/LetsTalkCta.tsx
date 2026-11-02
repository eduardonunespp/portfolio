import { useId, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { useI18n } from '../i18n/useI18n'
import { paths } from '../paths'

interface LetsTalkCtaProps {
  /** Small mono heading above the big link. Defaults to "Have a project in mind?". */
  label?: string
  /** Optional extra content under the link (Home shows email/phone). */
  children?: ReactNode
}

/** Big "Let's talk" link to /contact. Rendered by each page where the design has it. */
export function LetsTalkCta({ label, children }: LetsTalkCtaProps) {
  const { t } = useI18n()
  const headingId = useId()

  return (
    <section aria-labelledby={headingId} className="container cta">
      <h2 id={headingId} className="cta__heading">
        {label ?? t.common.cta.heading}
      </h2>
      <Link className="biglink" to={paths.contact}>
        <span className="biglink__text">{t.common.cta.link}</span>
        <svg
          className="arrow"
          width="72"
          height="72"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M6 18L18 6M8 6h10v10" />
        </svg>
      </Link>
      {children}
    </section>
  )
}
