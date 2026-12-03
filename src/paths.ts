export type PageKey = 'home' | 'experience' | 'skills' | 'projects' | 'contact'

export const paths: Record<PageKey, string> = {
  home: '/',
  experience: '/experience',
  skills: '/skills',
  projects: '/projects',
  contact: '/contact',
}

/** Order of the main / footer navigation. */
export const navOrder: PageKey[] = ['home', 'experience', 'skills', 'projects', 'contact']
