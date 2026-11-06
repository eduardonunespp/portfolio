import { Link } from 'react-router-dom'
import { ExperienceItem } from '../components/experience/ExperienceItem'
import { jobs } from '../components/experience/jobs'
import { LetsTalkCta } from '../components/LetsTalkCta'
import { PageHeader } from '../components/PageHeader'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useI18n } from '../i18n/useI18n'
import { paths } from '../paths'
import './ExperiencePage.css'

export default function ExperiencePage() {
  const { t } = useI18n()
  const copy = t.experience
  useDocumentTitle(t.common.meta.titles.experience)

  return (
    <>
      <div className="container page experience-page">
        <PageHeader eyebrow={copy.eyebrow} title={copy.title} />
        <ol className="experience-list">
          {jobs.map((job) => (
            <ExperienceItem
              key={job.id}
              job={job}
              copy={copy.jobs[job.id]}
              present={copy.present}
            />
          ))}
        </ol>
        <p className="experience-page__next">
          {copy.skillsPrompt}{' '}
          <Link className="ulink" to={paths.skills}>
            {copy.skillsLink}
          </Link>
        </p>
      </div>
      <LetsTalkCta />
    </>
  )
}
