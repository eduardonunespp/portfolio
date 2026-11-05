import { Link } from 'react-router-dom'
import { ExperienceItem } from '../components/experience/ExperienceItem'
import { jobs } from '../components/experience/jobs'
import { LetsTalkCta } from '../components/LetsTalkCta'
import { PageHeader } from '../components/PageHeader'
import { site } from '../config/site'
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
        <PageHeader
          eyebrow={copy.eyebrow}
          title={copy.title}
          aside={
            <a className="ulink ulink--block experience-page__cv" href={site.cvUrl} download="">
              {copy.downloadCv}
            </a>
          }
        />
        <ol className="experience-list">
          {jobs.map((job) => (
            <ExperienceItem
              key={job.id}
              job={job}
              copy={copy.jobs[job.id]}
              present={copy.present}
              monthPlaceholder={copy.monthPlaceholder}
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
