import { LetsTalkCta } from '../components/LetsTalkCta'
import { PageHeader } from '../components/PageHeader'
import { AiSection } from '../components/skills/AiSection'
import { SkillCard } from '../components/skills/SkillCard'
import { areasCount, coreStacksCount, engineeringAreas, pad2 } from '../components/skills/skillsData'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useI18n } from '../i18n/useI18n'
import './SkillsPage.css'

export default function SkillsPage() {
  const { t } = useI18n()
  const copy = t.skills
  useDocumentTitle(t.common.meta.titles.skills)

  return (
    <>
      <div className="container page skills-page">
        <PageHeader
          eyebrow={copy.eyebrow}
          title={copy.title}
          aside={
            <dl className="skills-stats">
              <div>
                <dt className="label">{copy.stats.areas}</dt>
                <dd>{pad2(areasCount)}</dd>
              </div>
              <div>
                <dt className="label">{copy.stats.coreStacks}</dt>
                <dd>{pad2(coreStacksCount)}</dd>
              </div>
            </dl>
          }
        />

        <section aria-labelledby="eng-title" className="skills-eng">
          <div className="skills-eng__intro">
            <p className="skills-eng__eyebrow">
              <span className="dot" aria-hidden="true" />
              {copy.engineering.eyebrow}
            </p>
            <h2 id="eng-title" className="skills-eng__title">
              {copy.engineering.title}
              <span className="skills-eng__count">{copy.engineering.count(pad2(engineeringAreas.length))}</span>
            </h2>
            <p className="skills-eng__lead">{copy.engineering.intro}</p>
          </div>
          <ul className="skills-eng__list">
            {engineeringAreas.map((area, i) => (
              <li key={area.id}>
                <SkillCard
                  area={area}
                  copy={copy.engineering.areas[area.id]}
                  index={i}
                  techAriaLabel={copy.coreTechAriaLabel}
                />
              </li>
            ))}
          </ul>
        </section>

        <AiSection />
      </div>
      <LetsTalkCta />
    </>
  )
}
