export type PageKey = 'home' | 'experience' | 'skills' | 'projects' | 'articles' | 'contact'

export const paths: Record<PageKey, string> = {
  home: '/',
  experience: '/experience',
  skills: '/skills',
  projects: '/projects',
  articles: '/articles',
  contact: '/contact',
}

/** Order of the main / footer navigation. */
export const navOrder: PageKey[] = ['home', 'experience', 'skills', 'projects', 'articles', 'contact']
