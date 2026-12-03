export type Lang = 'en' | 'pt'

export const langs: Lang[] = ['en', 'pt']
export const defaultLang: Lang = 'en'

/** Value for <html lang> / hreflang. */
export const htmlLang: Record<Lang, string> = { en: 'en', pt: 'pt-BR' }
