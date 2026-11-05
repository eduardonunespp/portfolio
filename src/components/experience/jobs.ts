import type { ExperienceDict } from '../../i18n/en/experience'

export type JobId = keyof ExperienceDict['jobs']

export interface Job {
  id: JobId
  /** ISO year-month, e.g. "2024-10"; null while unknown (a visible placeholder is shown). */
  start: string | null
  /** ISO year-month, or 'present' for the current job. */
  end: string | 'present'
}

/** Jobs in display order (most recent first). Copy lives in the experience dictionary. */
export const jobs: Job[] = [
  { id: 'metamundi', start: null, end: 'present' },
  { id: 'aled', start: '2024-10', end: '2025-05' },
  { id: 'neoCode', start: '2023-02', end: '2024-06' },
  { id: 'softwareCore', start: '2022-08', end: '2024-03' },
]

/** "2024-10" → "10.2024" (same in every language). */
export function formatMonth(isoMonth: string): string {
  const [year, month] = isoMonth.split('-')
  return `${month}.${year}`
}
