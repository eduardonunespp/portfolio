import type { EngineeringAreaCopy } from '../../i18n/en/skills'
import { pad2, type EngineeringArea } from './skillsData'
import { pillIcons } from './techIcons'
import { TechIconSvg } from './TechIconSvg'

interface SkillCardProps {
  area: EngineeringArea
  copy: EngineeringAreaCopy
  index: number
  techAriaLabel: string
}

function SkillPills({ skills }: { skills: string[] }) {
  return (
    <ul className="skills-pills">
      {skills.map((skill) => {
        const icon = pillIcons[skill]
        return (
          <li key={skill} className={icon ? 'has-icon' : undefined}>
            {icon && <TechIconSvg icon={icon} surface="dark" size={22} />}
            {skill}
          </li>
        )
      })}
    </ul>
  )
}

/** Dark engineering card: tech-badge layout (with `area.tech`, optionally plus pills) or pill layout. */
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
                className={[
                  'skill__badge',
                  tech.primary && 'skill__badge--primary',
                  tech.iconOnly && 'skill__badge--icon-only',
                ]
                  .filter(Boolean)
                  .join(' ')}
              >
                {tech.icon && (
                  <TechIconSvg
                    icon={tech.icon}
                    surface={tech.primary ? 'light' : 'dark'}
                    size={28}
                    width={tech.iconOnly ? 36 : undefined}
                  />
                )}
                {tech.iconOnly ? <span className="sr-only">{tech.label}</span> : tech.label}
              </li>
            ))}
          </ul>
          {num}
        </div>
        {copy.skills ? (
          <div className="skill__body">
            <h3 className="skill__title">{copy.title}</h3>
            <SkillPills skills={copy.skills} />
            <p className="skill__text">{copy.description}</p>
          </div>
        ) : (
          <div>
            <h3 className="skill__title skill__title--spaced">{copy.title}</h3>
            <p className="skill__text">{copy.description}</p>
          </div>
        )}
      </article>
    )
  }

  return (
    <article className="skill skill--pills">
      <div className="skill__top">
        <h3 className="skill__title">{copy.title}</h3>
        {num}
      </div>
      {copy.skills && <SkillPills skills={copy.skills} />}
      <p className="skill__text">{copy.description}</p>
    </article>
  )
}
