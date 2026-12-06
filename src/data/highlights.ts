import type { TechIconKey } from '../components/skills/techIcons'

export type HighlightKey = 'frontend' | 'backend' | 'experience' | 'cloud' | 'agents'

/** Home highlights, in display order (copy in src/i18n/<lang>/home.ts → highlights). */
export const highlightOrder: HighlightKey[] = ['frontend', 'backend', 'agents', 'cloud', 'experience']

/** Logos shown under each highlight (decorative: the text names the same technologies). Shown on a light surface. */
export const highlightIcons: Partial<Record<HighlightKey, TechIconKey[]>> = {
  frontend: ['angular', 'react', 'typescript'],
  backend: ['dotnet', 'java', 'python'],
  agents: ['mcp', 'claude'],
  cloud: ['aws', 'azure', 'gitlab'],
}

/** Wordmark logos that need a wider box. */
export const wideIcons: TechIconKey[] = ['dotnet']
