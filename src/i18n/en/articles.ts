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
    text: "Classic system design problems worked through step by step — requirements, estimates, trade-offs — plus lessons from the systems I build day to day. Follow me on LinkedIn to catch the first posts.",
    topicsLabel: 'Planned topics',
    topics: [
      'Scale from zero to millions of users',
      'Back-of-the-envelope estimation',
      'Design a rate limiter',
      'Design consistent hashing',
      'Design a key-value store',
      'Design a unique ID generator',
      'Design a URL shortener',
      'Design a notification system',
      'Design a chat system',
      'Multi-tenant SaaS architecture',
      'Cloud and CI/CD on AWS',
    ],
    follow: 'Follow on LinkedIn',
  },
}

export type ArticlesDict = typeof articles
