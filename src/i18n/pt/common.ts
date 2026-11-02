import type { CommonDict } from '../en/common'

export const common: CommonDict = {
  skipLink: 'Pular para o conteúdo',
  brand: {
    role: 'Desenvolvedor Full Stack',
    homeAriaLabel: 'Carlos Eduardo, início',
  },
  nav: {
    ariaLabel: 'Principal',
    items: {
      home: 'Início',
      experience: 'Experiência',
      skills: 'Habilidades',
      projects: 'Projetos',
      contact: 'Contato',
    },
  },
  langToggle: {
    label: 'EN',
    ariaLabel: 'View in English',
  },
  footer: {
    tagline: 'Software escalável, seguro e eficiente.',
    navAriaLabel: 'Rodapé',
    pagesHeading: 'Páginas',
    socialHeading: 'Redes',
    copyright: (year: number) => `© ${year} Carlos Eduardo`,
    backToTop: 'Voltar ao topo',
  },
  social: {
    github: 'GitHub',
    linkedin: 'LinkedIn',
    whatsapp: 'WhatsApp',
    email: 'E-mail',
    phone: 'Telefone',
  },
  quickNav: {
    label: 'Navegação rápida',
    openMenu: 'Abrir menu',
    closeMenu: 'Fechar menu',
  },
  cta: {
    heading: 'Tem um projeto em mente?',
    link: 'Vamos conversar',
  },
  meta: {
    titles: {
      home: 'Carlos Eduardo — Desenvolvedor Full Stack',
      experience: 'Experiência — Carlos Eduardo',
      skills: 'Habilidades — Carlos Eduardo',
      projects: 'Projetos — Carlos Eduardo',
      contact: 'Contato — Carlos Eduardo',
    },
  },
}
