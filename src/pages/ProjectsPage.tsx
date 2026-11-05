import { LetsTalkCta } from '../components/LetsTalkCta'
import { PageHeader } from '../components/PageHeader'
import { FeaturedProject } from '../components/projects/FeaturedProject'
import { ProjectCard } from '../components/projects/ProjectCard'
import { pad2, projects } from '../data/projects'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useI18n } from '../i18n/useI18n'
import './ProjectsPage.css'

const featured = projects.filter((p) => p.featured)
const others = projects.filter((p) => !p.featured)

export default function ProjectsPage() {
  const { t } = useI18n()
  useDocumentTitle(t.common.meta.titles.projects)

  return (
    <>
      <div className="container page projects-page">
        <PageHeader eyebrow={t.projects.eyebrow} title={t.projects.title} />
        <p className="projects-count">{t.projects.count(pad2(projects.length), projects.length)}</p>
        {featured.map((p) => (
          <FeaturedProject key={p.id} project={p} />
        ))}
        <ul className="projects-list">
          {others.map((p) => (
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
