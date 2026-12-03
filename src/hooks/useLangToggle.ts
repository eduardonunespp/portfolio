import { useI18n } from '../i18n/useI18n'
import { htmlLang } from '../i18n/types'

/** Everything a PT/EN toggle needs: text, accessible name, target `lang` and the action. */
export function useLangToggle() {
  const { t, lang, setLang } = useI18n()
  const next = lang === 'en' ? 'pt' : 'en'
  return {
    label: t.common.langToggle.label,
    ariaLabel: t.common.langToggle.ariaLabel,
    targetLang: htmlLang[next],
    toggle: () => setLang(next),
  }
}
