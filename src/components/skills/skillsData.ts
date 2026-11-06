import type { AiBadgeId, AiCardId, EngineeringAreaId } from '../../i18n/en/skills'
import type { TechIconKey } from './techIcons'

export interface TechBadge {
  label: string
  /** Tooltip, only where the design has one. */
  title?: string
  /** Light (inverted) badge — the primary technology of the group. */
  primary?: boolean
  icon?: TechIconKey
  /** The logo is the wordmark itself: show it alone (wider) and keep the label for screen readers only. */
  iconOnly?: boolean
}

export interface EngineeringArea {
  id: EngineeringAreaId
  /** Badge layout (01–04, 09). Areas without tech use the pill layout from the dictionary. */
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
      { label: '.NET', primary: true, icon: 'dotnet', iconOnly: true },
      { label: 'Java', icon: 'java' },
      { label: 'Spring', icon: 'spring' },
      { label: 'Python', icon: 'python' },
      { label: 'FastAPI', icon: 'fastapi' },
    ],
  },
  {
    id: 'databases',
    tech: [
      { label: 'SQL', icon: 'sqlServer' },
      { label: 'EF', icon: 'entityFramework' },
      { label: 'MySQL', icon: 'mysql' },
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
  {
    id: 'cloudDevops',
    tech: [
      { label: 'AWS', icon: 'aws' },
      { label: 'GitLab', icon: 'gitlab' },
    ],
  },
  { id: 'integrations' },
]

/** Front-end, back-end and databases. */
export const coreStacksCount = 3

/** Engineering areas + the AI focus area. */
export const areasCount = engineeringAreas.length + 1

/** 3 → "03" */
export function pad2(n: number): string {
  return String(n).padStart(2, '0')
}
