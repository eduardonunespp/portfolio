import type { EngineeringAreaCopy } from '../../i18n/en/skills'
import { pad2, type EngineeringArea } from './skillsData'

interface SkillCardProps {
  area: EngineeringArea
  copy: EngineeringAreaCopy
  index: number
  techAriaLabel: string
}

/** Dark engineering card: tech-badge layout (with `area.tech`) or pill layout. */
export function SkillCard({ area, copy, index, techAriaLabel }: SkillCardProps) {
  const num = (
    <span aria-hidden="true" className="skill__num">
      {pad2(index + 1)}
    </span>
  )

  if (area.tech) {
    return (
      <article className="skill">
        <div className="skill__top">
          <ul aria-label={techAriaLabel} className="skill__tech">
            {area.tech.map((tech) => (
              <li
                key={tech.label}
                title={tech.title}
                className={tech.primary ? 'skill__badge skill__badge--primary' : 'skill__badge'}
              >
                {tech.label}
              </li>
            ))}
          </ul>
          {num}
        </div>
        <div>
          <h3 className="skill__title skill__title--spaced">{copy.title}</h3>
          <p className="skill__text">{copy.description}</p>
        </div>
      </article>
    )
  }

  return (
    <article className="skill skill--pills">
      <div className="skill__top">
        <h3 className="skill__title">{copy.title}</h3>
        {num}
      </div>
      {copy.skills && (
        <ul className="skills-pills">
          {copy.skills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
      )}
      <p className="skill__text">{copy.description}</p>
    </article>
  )
}
