import { Link } from 'react-router-dom'
import { usePrevNext, type PageStep } from '../hooks/usePrevNext'
import { useI18n } from '../i18n/useI18n'
import './PageArrows.css'

const CHEVRON = { prev: 'M15 6l-6 6 6 6', next: 'M9 6l6 6-6 6' }

function PageArrow({ dir, step }: { dir: 'prev' | 'next'; step: PageStep }) {
  const { t } = useI18n()
  const name = t.common.nav.items[step.key]
  const label = dir === 'prev' ? t.common.quickNav.prevPage(name) : t.common.quickNav.nextPage(name)
  return (
    <Link className={`parrow parrow--${dir}`} to={step.path} aria-label={label}>
      <svg className="parrow__icon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={CHEVRON[dir]} />
      </svg>
      {/* Tooltip label (hover/focus); the link's accessible name comes from aria-label. */}
      <span className="parrow__name" aria-hidden="true">
        {name}
      </span>
    </Link>
  )
}

/**
 * Previous / next page buttons, vertically centred on the viewport edges.
 * Always visible (footer included). No wrap-around: Home has only "next", Contact only "prev".
 */
export function PageArrows() {
  const { prev, next } = usePrevNext()
  return (
    <div className="parrows">
      {prev && <PageArrow dir="prev" step={prev} />}
      {next && <PageArrow dir="next" step={next} />}
    </div>
  )
}
