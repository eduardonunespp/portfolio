import { useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useHeaderOutOfView } from '../hooks/useHeaderOutOfView'
import { useLangToggle } from '../hooks/useLangToggle'
import { usePrevNext, type PageStep } from '../hooks/usePrevNext'
import { useI18n } from '../i18n/useI18n'
import { navOrder, paths } from '../paths'
import './FloatingNav.css'

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'

/** Stagger index for CSS transition delays. */
const stagger = (i: number) => ({ '--i': i }) as CSSProperties

function LangToggle({ className }: { className: string }) {
  const { label, ariaLabel, targetLang, toggle } = useLangToggle()
  return (
    <button type="button" className={className} lang={targetLang} aria-label={ariaLabel} onClick={toggle}>
      {label}
    </button>
  )
}

const CHEVRON = { up: 'M6 15l6-6 6 6', down: 'M6 9l6 6 6-6' }

/** Rail arrow to the previous/next page; an inert, hidden span at the ends (no wrap-around). */
function RailArrow({ dir, step, index }: { dir: 'up' | 'down'; step: PageStep | null; index: number }) {
  const { t } = useI18n()
  const icon = (
    <svg className="fnav-rail__chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={CHEVRON[dir]} />
    </svg>
  )
  const cls = `fnav-rail__link fnav-rail__arrow fnav-rail__arrow--${dir}`
  return (
    <div className="fnav-rail__item" style={stagger(index)}>
      {step ? (
        <Link
          className={cls}
          to={step.path}
          aria-label={(dir === 'up' ? t.common.quickNav.prevPage : t.common.quickNav.nextPage)(t.common.nav.items[step.key])}
        >
          <span className="fnav-rail__label fnav-rail__label--mono">
            {dir === 'up' ? '↑' : '↓'} {t.common.nav.items[step.key]}
          </span>
          {icon}
        </Link>
      ) : (
        <span className={`${cls} is-disabled`} aria-hidden="true">
          {icon}
        </span>
      )}
    </div>
  )
}

/** Mobile panel step: "← Prev" / "Next →", or a hidden placeholder at the ends. */
function PanelStep({ dir, step }: { dir: 'prev' | 'next'; step: PageStep | null }) {
  const { t } = useI18n()
  const cls = `fnav-panel__step fnav-panel__step--${dir}`
  if (!step) return <span className={`${cls} is-disabled`} aria-hidden="true">{dir === 'prev' ? '←' : '→'}</span>
  const name = t.common.nav.items[step.key]
  return (
    <Link className={cls} to={step.path} aria-label={(dir === 'prev' ? t.common.quickNav.prevPage : t.common.quickNav.nextPage)(name)}>
      {dir === 'prev' ? <><span aria-hidden="true">←</span> {name}</> : <>{name} <span aria-hidden="true">→</span></>}
    </Link>
  )
}

/**
 * Navigation that takes over once the header scrolls away:
 * a right-hand tick rail on desktop (≥ 900px), a menu button + slide-in panel on mobile.
 */
export function FloatingNav() {
  const { t } = useI18n()
  const { pathname } = useLocation()
  const visible = useHeaderOutOfView()
  const { prev, next } = usePrevNext()
  const panelId = useId()

  const [open, setOpen] = useState(false)
  const [prevPath, setPrevPath] = useState(pathname)
  const fabRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const restoreFocus = useRef(false)

  // Close on route change (render-time state adjustment; no focus restore).
  if (prevPath !== pathname) {
    setPrevPath(pathname)
    setOpen(false)
  }

  const close = () => {
    restoreFocus.current = true
    setOpen(false)
  }

  // Focus management + body scroll lock + Esc while the panel is open.
  useEffect(() => {
    if (!open) {
      if (restoreFocus.current) fabRef.current?.focus()
      restoreFocus.current = false
      return
    }
    closeRef.current?.focus()
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape') {
        restoreFocus.current = true
        setOpen(false)
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  // Keep Tab inside the open panel.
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
      <div className="fnav" data-visible={visible} inert={!visible} aria-hidden={visible ? undefined : true}>
        <nav className="fnav-rail" aria-label={label}>
          <RailArrow dir="up" step={prev} index={0} />
          <span className="fnav-rail__sep" aria-hidden="true" />
          <ul className="fnav-rail__list">
            {navOrder.map((key, i) => (
              <li key={key} className="fnav-rail__item" style={stagger(i + 1)}>
                <NavLink className="fnav-rail__link" to={paths[key]} end>
                  <span className="fnav-rail__label">{t.common.nav.items[key]}</span>
                  <span className="fnav-rail__tick" aria-hidden="true" />
                </NavLink>
              </li>
            ))}
          </ul>
          <span className="fnav-rail__sep" aria-hidden="true" />
          <RailArrow dir="down" step={next} index={navOrder.length + 1} />
          <div className="fnav-rail__item" style={stagger(navOrder.length + 2)}>
            <LangToggle className="fnav-rail__lang" />
          </div>
        </nav>

        <button
          ref={fabRef}
          type="button"
          className="fnav-fab"
          aria-label={t.common.quickNav.openMenu}
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen(true)}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>
      </div>

      <div className="fnav-backdrop" data-open={open} aria-hidden="true" onClick={close} />
      <div
        ref={panelRef}
        id={panelId}
        className="fnav-panel"
        data-open={open}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        inert={!open}
        aria-hidden={open ? undefined : true}
        onKeyDown={trapFocus}
      >
        <div className="fnav-panel__top">
          <LangToggle className="fnav-panel__lang" />
          <button ref={closeRef} type="button" className="fnav-panel__close" aria-label={t.common.quickNav.closeMenu} onClick={close}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
        <nav aria-label={label}>
          <ul className="fnav-panel__list">
            {navOrder.map((key, i) => (
              <li key={key} style={stagger(i)}>
                <NavLink className="fnav-panel__link" to={paths[key]} end>
                  {t.common.nav.items[key]}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="fnav-panel__steps">
          <PanelStep dir="prev" step={prev} />
          <PanelStep dir="next" step={next} />
        </div>
      </div>
    </>
  )
}
