import type { TechFilter } from '../../data/projects'
import { projectFilters } from '../../data/projects'
import { useI18n } from '../../i18n/useI18n'

interface ProjectFiltersProps {
  value: TechFilter
  onChange: (filter: TechFilter) => void
  /** Number of projects currently shown (announced politely). */
  count: number
}

/** Technology toggle buttons + live project count. */
export function ProjectFilters({ value, onChange, count }: ProjectFiltersProps) {
  const { t } = useI18n()
  const padded = String(count).padStart(2, '0')

  return (
    <div className="projects-toolbar">
      <div role="group" aria-label={t.projects.filters.ariaLabel} className="projects-toolbar__filters">
        {projectFilters.map((f) => (
          <button
            key={f}
            type="button"
            className="projects-filter"
            aria-pressed={f === value}
            onClick={() => onChange(f)}
          >
            {f === 'All' ? t.projects.filters.all : f}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="projects-toolbar__count">
        {t.projects.count(padded, count)}
      </p>
    </div>
  )
}
