import { externalLinkProps } from '../../config/site'
import type { Project } from '../../data/projects'
import { useI18n } from '../../i18n/useI18n'

/** One project tile: screenshot, numbered title, kind, description, stack and optional link. */
export function ProjectCard({ project }: { project: Project }) {
  const { lang, t } = useI18n()
  const href = project.url ?? '#'

  return (
    <article className="work">
      <div className="work__media">
        <img
          src={project.img}
          alt={project.alt[lang]}
          width={600}
          height={450}
          loading="lazy"
          decoding="async"
        />
      </div>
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
      {project.hasLink && (
        <a className="ulink ulink--block work__link" href={href} {...externalLinkProps(href)}>
          {project.linkLabel[lang]}
        </a>
      )}
    </article>
  )
}
