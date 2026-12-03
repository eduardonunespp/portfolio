import { useLangToggle } from '../hooks/useLangToggle'

/** PT/EN switch button (shared by the header and the menu panel). */
export function LangToggle({ className }: { className: string }) {
  const { label, ariaLabel, targetLang, toggle } = useLangToggle()
  return (
    <button type="button" className={className} lang={targetLang} aria-label={ariaLabel} onClick={toggle}>
      {label}
    </button>
  )
}
