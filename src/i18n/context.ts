import { createContext } from 'react'
import type { Dictionary } from './dictionaries'
import type { Lang } from './types'

export interface I18nValue {
  lang: Lang
  setLang: (lang: Lang) => void
  /** Typed combined dictionary: t.common, t.home, t.experience, t.skills, t.projects, t.contact */
  t: Dictionary
}

export const I18nContext = createContext<I18nValue | null>(null)
