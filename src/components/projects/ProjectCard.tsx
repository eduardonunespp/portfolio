import type { Project } from '../../data/projects'
import { BrowserFrame } from './BrowserFrame'
import { useI18n } from '../../i18n/useI18n'

/** Project row: screenshot in a browser frame + numbered title, kind, description and stack. */
export function ProjectCard({ project }: { project: Project }) {
  const { lang, t } = useI18n()

  return (
    <article className="work">
      <BrowserFrame image={project.images[0]} lang={lang} sizes="(min-width: 1000px) 58vw, 100vw" />
      <div className="work__body">
        <div className="work__head">
          <h2 className="work__title">
            <span className="work__num">{project.num}</span>
            {project.name[lang]}
          </h2>
          <p className="work__kind">{project.kind[lang]}</p>
        </div>
        <p className="work__desc">{project.desc[lang]}</p>
        <p className="work__tech">
          <span className="sr-only">{t.projects.techLabel}</span>
          {project.tech[lang]}
        </p>
      </div>
    </article>
  )
}
