import { en, type Dictionary } from './en'
import { pt } from './pt'
import type { Lang } from './types'

export type { Dictionary }

export const dictionaries: Record<Lang, Dictionary> = { en, pt }
