import type { Project } from '../../data/projects'
import { useI18n } from '../../i18n/useI18n'

/** Featured project row: screenshot in a browser frame + numbered title, kind, description and stack. */
export function ProjectCard({ project }: { project: Project }) {
  const { lang, t } = useI18n()

  return (
    <article className="work">
      <div className="work__frame">
        <div className="work__bar" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <div className="work__media">
          <img
            src={project.img}
            srcSet={project.srcSet}
            sizes="(min-width: 1000px) 58vw, 100vw"
            alt={project.alt[lang]}
            width={project.imgWidth}
            height={project.imgHeight}
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>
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
