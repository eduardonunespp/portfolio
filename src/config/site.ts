/**
 * Every personal detail of the site lives here.
 * A value that is '#', empty or bracketed is treated as a placeholder (inert link).
 */
import { dictionaries } from '../i18n/dictionaries'
import type { Lang } from '../i18n/types'

export const site = {
  name: 'Carlos Eduardo',
  email: 'eduardodevssh@gmail.com',
  phone: { display: '+55 (85) 99613-2791', href: 'tel:+5585996132791' },
  /** Direct chat link; build the href with `whatsappHref(lang)` (adds the localised greeting). */
  whatsapp: { display: '+55 (85) 99613-2791', url: 'https://wa.me/5585996132791' },
  github: { display: '/eduardonunespp', href: 'https://github.com/eduardonunespp' },
  linkedin: { display: '/in/carlos-eduardo-2a29b4285', href: 'https://www.linkedin.com/in/carlos-eduardo-2a29b4285/' },
  contactEndpoint: import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined,
  /** Web3Forms access key (public by design: it only allows sending to this inbox). Empty → FormSubmit. */
  web3formsKey: (import.meta.env.VITE_WEB3FORMS_KEY as string | undefined) ?? '',
} as const

/** True while a value is still a bracketed design placeholder, '#', or empty. */
export function isPlaceholder(value: string | null | undefined): boolean {
  const v = value?.trim() ?? ''
  return v === '' || v === '#' || v.startsWith('[')
}

/** `mailto:` link for the configured email, or '#' while it is a placeholder. */
export const emailHref: string = isPlaceholder(site.email) ? '#' : `mailto:${site.email}`

/** Direct WhatsApp link with a prefilled greeting in the current language (`t.common.social.whatsappGreeting`). */
export function whatsappHref(lang: Lang): string {
  return `${site.whatsapp.url}?text=${encodeURIComponent(dictionaries[lang].common.social.whatsappGreeting)}`
}

/** Extra attributes for links that leave the site (opens in a new tab). */
export function externalLinkProps(href: string): { target?: string; rel?: string } {
  return /^https?:\/\//.test(href) ? { target: '_blank', rel: 'noopener noreferrer' } : {}
}
