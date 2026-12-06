import type { ReactElement } from 'react'
import { paths } from './paths'
import HomePage from './pages/HomePage'
import ExperiencePage from './pages/ExperiencePage'
import SkillsPage from './pages/SkillsPage'
import ProjectsPage from './pages/ProjectsPage'
import ContactPage from './pages/ContactPage'
import ArticlesPage from './pages/ArticlesPage'
import ArticlePage from './pages/ArticlePage'

export interface RouteConfig {
  path: string
  element: ReactElement
  /** Light: white page + dark footer. Dark: #0A0A0A page + inverted white footer. */
  theme: 'light' | 'dark'
  header?: 'overlay'
}

export const routes: RouteConfig[] = [
  { path: paths.home, element: <HomePage />, theme: 'light', header: 'overlay' },
  { path: paths.experience, element: <ExperiencePage />, theme: 'light' },
  { path: paths.skills, element: <SkillsPage />, theme: 'dark' },
  { path: paths.projects, element: <ProjectsPage />, theme: 'light' },
  { path: paths.articles, element: <ArticlesPage />, theme: 'light' },
  // Article detail: not a nav step (no prev/next arrows), the Articles nav item stays active.
  { path: `${paths.articles}/:slug`, element: <ArticlePage />, theme: 'light' },
  { path: paths.contact, element: <ContactPage />, theme: 'dark' },
]
