import type { ArticlesDict } from '../en/articles'

/** Articles page copy (pt-BR). Must satisfy the EN shape. */
export const articles: ArticlesDict = {
  eyebrow: 'Artigos',
  title: 'Notas sobre system design e construção de software.',
  count: (padded: string, n: number) => `${padded} ${n === 1 ? 'artigo' : 'artigos'}`,
  readingTime: (min: number) => `${min} min de leitura`,
  writtenIn: { en: 'Inglês', pt: 'Português' },
  readMore: 'Ler artigo',
  readOnLinkedIn: 'Ler no LinkedIn',
  back: 'Todos os artigos',
  tagsLabel: 'Tags',
  empty: {
    badge: 'Em breve',
    title: 'Os primeiros artigos estão a caminho.',
    text: 'Problemas clássicos de system design resolvidos passo a passo — requisitos, estimativas e trade-offs — além de lições dos sistemas que construo no dia a dia. Me siga no LinkedIn para acompanhar os primeiros posts.',
    topicsLabel: 'Temas planejados',
    topics: [
      'Escalar de zero a milhões de usuários',
      'Estimativas de ordem de grandeza (back-of-the-envelope)',
      'Projetar um rate limiter',
      'Projetar consistent hashing',
      'Projetar um key-value store',
      'Projetar um gerador de IDs únicos',
      'Projetar um encurtador de URLs',
      'Projetar um sistema de notificações',
      'Projetar um sistema de chat',
      'Arquitetura SaaS multi-tenant',
      'Cloud e CI/CD na AWS',
    ],
    follow: 'Seguir no LinkedIn',
  },
}
