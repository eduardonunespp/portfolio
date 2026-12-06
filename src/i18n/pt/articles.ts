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
    text: 'Vou escrever sobre os sistemas que construo no dia a dia — decisões de arquitetura, trade-offs e o que aprendi colocando tudo em produção. Me siga no LinkedIn para acompanhar os primeiros posts.',
    topicsLabel: 'Temas planejados',
    topics: [
      'Fundamentos de system design',
      'Arquitetura SaaS multi-tenant',
      'Integrações: WhatsApp, GDS e APIs de terceiros',
      'Front-end em escala com Angular e React',
      'Cloud e CI/CD na AWS',
    ],
    follow: 'Seguir no LinkedIn',
  },
}
