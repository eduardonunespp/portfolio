import type { JobCopy } from '../../i18n/en/experience'
import { formatMonth, type Job } from './jobs'

interface ExperienceItemProps {
  job: Job
  copy: JobCopy
  /** End label of the current job, in the current language. */
  present: string
}

/** One row of the experience timeline: period · company/role · highlights. */
export function ExperienceItem({ job, copy, present }: ExperienceItemProps) {
  return (
    <li className="experience-item">
      <p className="experience-item__period">
        <time dateTime={job.start}>{formatMonth(job.start)}</time> —{' '}
        {job.end === 'present' ? present : <time dateTime={job.end}>{formatMonth(job.end)}</time>}
      </p>
      <div className="experience-item__head">
        <h2 className="experience-item__company">{copy.company}</h2>
        <p className="experience-item__role">{copy.role}</p>
      </div>
      <ul className="experience-item__highlights">
        {copy.highlights.map((text) => (
          <li key={text}>{text}</li>
        ))}
      </ul>
    </li>
  )
}
