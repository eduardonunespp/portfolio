export const articles = {
  eyebrow: 'Articles',
  title: 'Notes on system design and building software.',
  count: (padded: string, n: number) => `${padded} ${n === 1 ? 'article' : 'articles'}`,
  readingTime: (min: number) => `${min} min read`,
  writtenIn: { en: 'English', pt: 'Portuguese' },
  readMore: 'Read article',
  readOnLinkedIn: 'Read on LinkedIn',
  back: 'All articles',
  tagsLabel: 'Tags',
  empty: {
    badge: 'Coming soon',
    title: 'First articles on the way.',
    text: "I'm writing about the systems I build day to day — architecture decisions, trade-offs and what I learned shipping them. Follow me on LinkedIn to catch the first posts.",
    topicsLabel: 'Planned topics',
    topics: [
      'System design fundamentals',
      'Multi-tenant SaaS architecture',
      'Integrations: WhatsApp, GDS and third-party APIs',
      'Front-end at scale with Angular and React',
      'Cloud and CI/CD on AWS',
    ],
    follow: 'Follow on LinkedIn',
  },
}

export type ArticlesDict = typeof articles
