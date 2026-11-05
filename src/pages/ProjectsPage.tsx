import { LetsTalkCta } from '../components/LetsTalkCta'
import { PageHeader } from '../components/PageHeader'
import { ProjectCard } from '../components/projects/ProjectCard'
import { pad2, projects } from '../data/projects'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useI18n } from '../i18n/useI18n'
import './ProjectsPage.css'

export default function ProjectsPage() {
  const { t } = useI18n()
  useDocumentTitle(t.common.meta.titles.projects)

  return (
    <>
      <div className="container page projects-page">
        <PageHeader eyebrow={t.projects.eyebrow} title={t.projects.title} />
        <p className="projects-count">{t.projects.count(pad2(projects.length), projects.length)}</p>
        <ul className="projects-list">
          {projects.map((p) => (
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
