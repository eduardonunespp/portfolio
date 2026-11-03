import type { AiBadgeId, AiCardId, EngineeringAreaId } from '../../i18n/en/skills'
import type { TechIconKey } from './techIcons'

export interface TechBadge {
  label: string
  /** Tooltip, only where the design has one. */
  title?: string
  /** Light (inverted) badge — the primary technology of the group. */
  primary?: boolean
  icon?: TechIconKey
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
      { label: 'Angular', title: 'Angular', primary: true, icon: 'angular' },
      { label: 'React', title: 'React', primary: true, icon: 'react' },
      { label: 'TS', icon: 'typescript' },
    ],
  },
  {
    id: 'backend',
    tech: [
      { label: '.NET', primary: true, icon: 'dotnet' },
      { label: 'Java', icon: 'java' },
      { label: 'Spring', icon: 'spring' },
    ],
  },
  {
    id: 'databases',
    tech: [
      { label: 'SQL', icon: 'sqlServer' },
      { label: 'EF', icon: 'entityFramework' },
    ],
  },
  {
    id: 'stateData',
    tech: [
      { label: 'RxJs', icon: 'rxjs' },
      { label: 'Query', icon: 'reactQuery' },
    ],
  },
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
