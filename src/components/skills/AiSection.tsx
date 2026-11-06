import { useI18n } from '../../i18n/useI18n'
import { aiCards } from './skillsData'

/** Secondary "AI & agents" section, below Engineering, with the same dark cards. Home links here as /skills#ai. */
export function AiSection() {
  const { t } = useI18n()
  const copy = t.skills.ai

  return (
    <section id="ai" aria-labelledby="ai-title" className="skills-ai">
      <h2 id="ai-title" className="skills-section-title">
        {copy.title}
      </h2>
      <p className="skills-ai__lead">{copy.intro}</p>
      <div className="skills-ai__grid">
        {aiCards.map((id, i) => {
          const card = copy.cards[id]
          return (
            <article key={id} className="skill skill--pills">
              <div className="skill__top">
                <h3 className="skill__title">{card.title}</h3>
                <span aria-hidden="true" className="skill__num">
                  A{i + 1}
                </span>
              </div>
              <ul aria-label={t.skills.skillsAriaLabel} className="skills-pills">
                {card.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
              <p className="skill__text">{card.description}</p>
            </article>
          )
        })}
      </div>
    </section>
  )
}
