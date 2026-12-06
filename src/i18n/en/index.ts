import { common } from './common'
import { home } from './home'
import { experience } from './experience'
import { skills } from './skills'
import { projects } from './projects'
import { contact } from './contact'
import { articles } from './articles'

export const en = { common, home, experience, skills, projects, articles, contact }

/** Shape every locale must satisfy (derived from EN). */
export type Dictionary = typeof en
