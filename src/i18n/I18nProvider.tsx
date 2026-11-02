import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { I18nContext, type I18nValue } from './context'
import { dictionaries } from './dictionaries'
import { defaultLang, htmlLang, langs, type Lang } from './types'

export const LANG_STORAGE_KEY = 'portfolio.lang'

function readStoredLang(): Lang {
  try {
    const stored = window.localStorage.getItem(LANG_STORAGE_KEY)
    if (stored && (langs as string[]).includes(stored)) return stored as Lang
  } catch {
    // Storage unavailable (private mode, blocked site data…): use the default.
  }
  return defaultLang
}

function storeLang(lang: Lang) {
  try {
    window.localStorage.setItem(LANG_STORAGE_KEY, lang)
  } catch {
    // Ignore: the choice just won't persist.
  }
}

export function I18nProvider({ children, initialLang }: { children: ReactNode; initialLang?: Lang }) {
  const [lang, setLangState] = useState<Lang>(() => initialLang ?? readStoredLang())

  useEffect(() => {
    document.documentElement.lang = htmlLang[lang]
  }, [lang])

  const setLang = useCallback((next: Lang) => {
    setLangState(next)
    storeLang(next)
  }, [])

  const value = useMemo<I18nValue>(() => ({ lang, setLang, t: dictionaries[lang] }), [lang, setLang])

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}
