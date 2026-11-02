import type { AiBadgeId, AiCardId, EngineeringAreaId } from '../../i18n/en/skills'

export interface TechBadge {
  label: string
  /** Tooltip, only where the design has one. */
  title?: string
  /** Light (inverted) badge — the primary technology of the group. */
  primary?: boolean
}

export interface EngineeringArea {
  id: EngineeringAreaId
  /** Badge layout (01–04). Areas without tech use the pill layout from the dictionary. */
  tech?: TechBadge[]
}

/** First badge is the highlighted one. Labels come from the dictionary. */
export const aiBadges: AiBadgeId[] = ['mcp', 'agents', 'llms']

export const aiCards: AiCardId[] = ['mcp', 'orchestration', 'llm', 'engineering']

export const engineeringAreas: EngineeringArea[] = [
  {
    id: 'frontend',
    tech: [
      { label: 'Angular', title: 'Angular', primary: true },
      { label: 'React', title: 'React', primary: true },
      { label: 'TS' },
    ],
  },
  { id: 'backend', tech: [{ label: '.NET', primary: true }, { label: 'Java' }, { label: 'Spring' }] },
  { id: 'databases', tech: [{ label: 'SQL' }, { label: 'EF' }] },
  { id: 'stateData', tech: [{ label: 'RxJs' }, { label: 'Query' }] },
  { id: 'uiStyling' },
  { id: 'architecture' },
  { id: 'quality' },
  { id: 'people' },
]

/** Front-end, back-end and databases. */
export const coreStacksCount = 3

/** Engineering areas + the AI focus area. */
export const areasCount = engineeringAreas.length + 1

/** 3 → "03" */
export function pad2(n: number): string {
  return String(n).padStart(2, '0')
}
