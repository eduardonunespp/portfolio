import type { PageKey } from '../../paths'

export const common = {
  skipLink: 'Skip to content',
  brand: {
    role: 'Full Stack Developer',
    homeAriaLabel: 'Carlos Eduardo, home',
  },
  nav: {
    ariaLabel: 'Main',
    items: {
      home: 'Home',
      experience: 'Experience',
      skills: 'Skills',
      projects: 'Projects',
      articles: 'Articles',
      contact: 'Contact',
    } as Record<PageKey, string>,
  },
  langToggle: {
    /** Text of the toggle: the language you switch TO. */
    label: 'PT',
    ariaLabel: 'Ver em português',
  },
  footer: {
    tagline: 'Scalable, secure and efficient software.',
    navAriaLabel: 'Footer',
    pagesHeading: 'Pages',
    socialHeading: 'Social',
    copyright: (year: number) => `© ${year} Carlos Eduardo`,
    backToTop: 'Back to top',
  },
  social: {
    github: 'GitHub',
    linkedin: 'LinkedIn',
    whatsapp: 'WhatsApp',
    /** Prefilled message of the direct WhatsApp link. */
    whatsappGreeting: 'Hi Carlos, I saw your portfolio and would like to talk.',
    email: 'Email',
    phone: 'Phone',
  },
  quickNav: {
    /** Floating navigation shown once the header scrolls out of view. */
    label: 'Quick navigation',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    prevPage: (name: string) => `Previous page: ${name}`,
    nextPage: (name: string) => `Next page: ${name}`,
  },
  cta: {
    heading: 'Have a project in mind?',
    link: "Let's talk",
  },
  meta: {
    titles: {
      home: 'Carlos Eduardo — Full Stack Developer',
      experience: 'Experience — Carlos Eduardo',
      skills: 'Skills — Carlos Eduardo',
      projects: 'Projects — Carlos Eduardo',
      articles: 'Articles — Carlos Eduardo',
      contact: 'Contact — Carlos Eduardo',
    } as Record<PageKey, string>,
  },
}

export type CommonDict = typeof common
