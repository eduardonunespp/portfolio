import { useState } from 'react'
import { LetsTalkCta } from '../components/LetsTalkCta'
import { PageHeader } from '../components/PageHeader'
import { ProjectCard } from '../components/projects/ProjectCard'
import { ProjectFilters } from '../components/projects/ProjectFilters'
import { filterProjects, projects, type TechFilter } from '../data/projects'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useI18n } from '../i18n/useI18n'
import './ProjectsPage.css'

export default function ProjectsPage() {
  const { t } = useI18n()
  useDocumentTitle(t.common.meta.titles.projects)
  const [filter, setFilter] = useState<TechFilter>('All')
  const shown = filterProjects(projects, filter)

  return (
    <>
      <div className="container page projects-page">
        <PageHeader eyebrow={t.projects.eyebrow} title={t.projects.title} />
        <ProjectFilters value={filter} onChange={setFilter} count={shown.length} />
        <ul className="projects-grid">
          {shown.map((p) => (
            <li key={p.id}>
              <ProjectCard project={p} />
            </li>
          ))}
        </ul>
      </div>
      <LetsTalkCta />
    </>
  )
}
