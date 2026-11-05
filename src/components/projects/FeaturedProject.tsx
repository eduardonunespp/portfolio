import { useId, useState } from 'react'
import type { Project } from '../../data/projects'
import { useI18n } from '../../i18n/useI18n'
import { BrowserFrame } from './BrowserFrame'

/**
 * Large featured block: name, lead, labelled detail columns, stack and a screenshot gallery.
 * Activating a thumbnail swaps it with the main image.
 */
export function FeaturedProject({ project }: { project: Project }) {
  const { lang, t } = useI18n()
  const copy = t.projects.featured
  const headingId = useId()
  const mainId = useId()
  // Image indices: [main, ...thumbnails]
  const [order, setOrder] = useState(() => project.images.map((_, i) => i))
  const main = project.images[order[0]]

  function show(slot: number) {
    setOrder((prev) => {
      const next = [...prev]
      ;[next[0], next[slot]] = [next[slot], next[0]]
      return next
    })
  }

  return (
    <article className="featured" aria-labelledby={headingId}>
      <div className="featured__text">
        <p className="featured__eyebrow">
          <span className="dot" aria-hidden="true" />
          {copy.eyebrow}
        </p>
        <div className="featured__head">
          <h2 id={headingId} className="featured__name">
            <span className="work__num">{project.num}</span>
            {project.name[lang]}
          </h2>
          <p className="featured__kind">{project.kind[lang]}</p>
        </div>
        <p className="featured__lead">{project.desc[lang]}</p>
        {project.sections && (
          <div className="featured__sections">
            {project.sections.map((s) => (
              <section key={s.label.en} className="featured__section">
                <h3 className="label">{s.label[lang]}</h3>
                <p>{s.body[lang]}</p>
              </section>
            ))}
          </div>
        )}
        <p className="work__tech featured__tech">
          <span className="sr-only">{t.projects.techLabel}</span>
          {project.tech[lang]}
        </p>
      </div>

      <div className="featured__gallery" role="group" aria-label={copy.galleryLabel(project.name[lang])}>
        <div id={mainId} className="featured__main" aria-live="polite">
          <BrowserFrame image={main} lang={lang} sizes="(min-width: 1280px) 1150px, 100vw" />
        </div>
        {order.length > 1 && (
          <ul className="featured__thumbs">
            {order.slice(1).map((imageIndex, i) => {
              const img = project.images[imageIndex]
              return (
                <li key={i}>
                  <button
                    type="button"
                    className="featured__thumb"
                    aria-label={copy.show(img.alt[lang])}
                    aria-controls={mainId}
                    onClick={() => show(i + 1)}
                  >
                    <BrowserFrame image={img} lang={lang} sizes="50vw" />
                  </button>
                </li>
              )
            })}
          </ul>
        )}
      </div>
    </article>
  )
}
