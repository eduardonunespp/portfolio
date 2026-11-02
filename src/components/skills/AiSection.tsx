import { useI18n } from '../../i18n/useI18n'
import { aiBadges, aiCards } from './skillsData'

/** Light "AI & agents" focus panel. Home links here as /skills#ai. */
export function AiSection() {
  const { t } = useI18n()
  const copy = t.skills.ai

  return (
    <section id="ai" aria-labelledby="ai-title" className="skills-ai">
      <div className="skills-ai__intro">
        <div className="skills-ai__text">
          <p className="skills-ai__eyebrow">
            <span className="dot" aria-hidden="true" />
            {copy.eyebrow}
          </p>
          <h2 id="ai-title" className="skills-ai__title">
            {copy.title}
          </h2>
          <p className="skills-ai__lead">{copy.intro}</p>
        </div>
        <ul aria-label={t.skills.coreTechAriaLabel} className="skills-ai__badges">
          {aiBadges.map((id, i) => (
            <li key={id} className={i === 0 ? 'skills-ai__badge skills-ai__badge--primary' : 'skills-ai__badge'}>
              {copy.badges[id]}
            </li>
          ))}
        </ul>
      </div>
      <div className="skills-ai__grid">
        {aiCards.map((id, i) => {
          const card = copy.cards[id]
          return (
            <article key={id} className="skills-ai__card">
              <p aria-hidden="true" className="skills-ai__num">
                A{i + 1}
              </p>
              <h3 className="skills-ai__card-title">{card.title}</h3>
              <p className="skills-ai__card-text">{card.description}</p>
              <ul aria-label={t.skills.skillsAriaLabel} className="skills-pills skills-pills--light">
                {card.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </article>
          )
        })}
      </div>
    </section>
  )
}
