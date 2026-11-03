import { Link } from 'react-router-dom'
import { useIntersecting, useScrolledPast } from '../hooks/useIntersecting'
import { usePrevNext, type PageStep } from '../hooks/usePrevNext'
import { useI18n } from '../i18n/useI18n'
import './PageArrows.css'

const ARROW = { prev: 'M21 12H3M9 6l-6 6 6 6', next: 'M3 12h18M15 6l6 6-6 6' }

function PageArrow({ dir, step }: { dir: 'prev' | 'next'; step: PageStep }) {
  const { t } = useI18n()
  const name = t.common.nav.items[step.key]
  const label = dir === 'prev' ? t.common.quickNav.prevPage(name) : t.common.quickNav.nextPage(name)
  const icon = (
    <svg className="parrow__icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={ARROW[dir]} />
    </svg>
  )
  return (
    <Link className={`parrow parrow--${dir}`} to={step.path} aria-label={label}>
      {dir === 'prev' && icon}
      <span className="parrow__name">{name}</span>
      {dir === 'next' && icon}
    </Link>
  )
}

/**
 * Large previous / next page pills in the bottom corners.
 * Shown once the page is scrolled past ~1 viewport (the 100vh sentinel), hidden again while the footer is visible.
 * No wrap-around: Home has only "next", Contact only "prev".
 */
export function PageArrows() {
  const pastFold = useScrolledPast('[data-sentinel="fold"]')
  const footerIn = useIntersecting('footer.site-footer', false)
  const { prev, next } = usePrevNext()
  const visible = pastFold && !footerIn

  return (
    <div className="parrows" data-visible={visible} inert={!visible} aria-hidden={visible ? undefined : true}>
      {prev && <PageArrow dir="prev" step={prev} />}
      {next && <PageArrow dir="next" step={next} />}
    </div>
  )
}
