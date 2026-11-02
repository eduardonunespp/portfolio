/**
 * Every personal detail / placeholder of the site lives here.
 * Bracketed values come from the design and must be replaced with real data
 * before publishing. While an href is '#', the link stays inert.
 */
export const site = {
  name: 'Carlos Eduardo',
  email: '[your@email.com]',
  phone: { display: '[+55 (00) 00000-0000]', href: '#' }, // e.g. 'tel:+5585900000000'
  whatsapp: { display: '[+55 (00) 00000-0000]', href: '#' }, // e.g. 'https://wa.me/5585900000000'
  github: { display: '[/your-username]', href: '#' }, // e.g. 'https://github.com/username'
  linkedin: { display: '[/in/your-profile]', href: '#' }, // e.g. 'https://www.linkedin.com/in/username'
  cvUrl: '#', // TODO: put the CV pdf in public/ and set '/cv.pdf'
  heroPhotoUrl: '', // empty → grey placeholder block on the Home hero
  contactEndpoint: import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined,
} as const

/** True while a value is still a bracketed design placeholder, '#', or empty. */
export function isPlaceholder(value: string | null | undefined): boolean {
  const v = value?.trim() ?? ''
  return v === '' || v === '#' || v.startsWith('[')
}

/** `mailto:` link for the configured email, or '#' while it is a placeholder. */
export const emailHref: string = isPlaceholder(site.email) ? '#' : `mailto:${site.email}`

/** Extra attributes for links that leave the site (opens in a new tab). */
export function externalLinkProps(href: string): { target?: string; rel?: string } {
  return /^https?:\/\//.test(href) ? { target: '_blank', rel: 'noopener noreferrer' } : {}
}
