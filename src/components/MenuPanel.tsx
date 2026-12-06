import { useEffect, useRef, type KeyboardEvent, type RefObject } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { usePrevNext, type PageStep } from '../hooks/usePrevNext'
import { useI18n } from '../i18n/useI18n'
import { navOrder, paths } from '../paths'
import { LangToggle } from './LangToggle'
import './MenuPanel.css'

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'

/** "← Prev" / "Next →", or a hidden placeholder at the ends. */
function PanelStep({ dir, step }: { dir: 'prev' | 'next'; step: PageStep | null }) {
  const { t } = useI18n()
  const cls = `menu-panel__step menu-panel__step--${dir}`
  if (!step) return <span className={`${cls} is-disabled`} aria-hidden="true">{dir === 'prev' ? '←' : '→'}</span>
  const name = t.common.nav.items[step.key]
  return (
    <Link className={cls} to={step.path} aria-label={(dir === 'prev' ? t.common.quickNav.prevPage : t.common.quickNav.nextPage)(name)}>
      {dir === 'prev' ? <><span aria-hidden="true">←</span> {name}</> : <>{name} <span aria-hidden="true">→</span></>}
    </Link>
  )
}

interface MenuPanelProps {
  id: string
  open: boolean
  onClose: () => void
  /** Gets focus back when the panel is closed by the user (not on route change). */
  returnFocusRef: RefObject<HTMLButtonElement | null>
}

/**
 * Slide-in navigation panel (opened from the header's Menu button).
 * Esc / close button / backdrop close it; focus moves in on open and back on close;
 * Tab is trapped inside; body scroll is locked while open.
 */
export function MenuPanel({ id, open, onClose, returnFocusRef }: MenuPanelProps) {
  const { t } = useI18n()
  const { prev, next } = usePrevNext()
  const panelRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const restoreFocus = useRef(false)

  const close = () => {
    restoreFocus.current = true
    onClose()
  }

  useEffect(() => {
    if (!open) {
      if (restoreFocus.current) returnFocusRef.current?.focus()
      restoreFocus.current = false
      return
    }
    closeRef.current?.focus()
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape') {
        restoreFocus.current = true
        onClose()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKey)
    }
  }, [open, onClose, returnFocusRef])

  const trapFocus = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== 'Tab' || !panelRef.current) return
    const items = [...panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)]
    if (!items.length) return
    const first = items[0]
    const last = items[items.length - 1]
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault()
      last.focus()
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault()
      first.focus()
    }
  }

  const label = t.common.quickNav.label

  return (
    <>
      <div className="menu-backdrop" data-open={open} aria-hidden="true" onClick={close} />
      <div
        ref={panelRef}
        id={id}
        className="menu-panel"
        data-open={open}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        inert={!open}
        aria-hidden={open ? undefined : true}
        onKeyDown={trapFocus}
      >
        <div className="menu-panel__top">
          <LangToggle className="menu-panel__lang" />
          <button ref={closeRef} type="button" className="menu-panel__close" aria-label={t.common.quickNav.closeMenu} onClick={close}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
        <nav aria-label={label}>
          <ul className="menu-panel__list">
            {navOrder.map((key) => (
              <li key={key}>
                <NavLink className="menu-panel__link" to={paths[key]} end={paths[key] === '/'}>
                  {t.common.nav.items[key]}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="menu-panel__steps">
          <PanelStep dir="prev" step={prev} />
          <PanelStep dir="next" step={next} />
        </div>
      </div>
    </>
  )
}
