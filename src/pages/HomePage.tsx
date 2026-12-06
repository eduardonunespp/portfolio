import { Link } from 'react-router-dom'
import { LetsTalkCta } from '../components/LetsTalkCta'
import { emailHref, externalLinkProps, site, whatsappHref } from '../config/site'
import { pad2, projects } from '../data/projects'
import hero from '../assets/hero.webp'
import hero768 from '../assets/hero-768.webp'
import { TechIconSvg } from '../components/skills/TechIconSvg'
import type { TechIconKey } from '../components/skills/techIcons'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useI18n } from '../i18n/useI18n'
import { paths } from '../paths'
import './HomePage.css'

const selectedWork = projects.slice(0, 4)

/** Logos shown under each highlight (decorative: the text names the same technologies). */
const highlightIcons: Partial<Record<'frontend' | 'backend' | 'cloud', TechIconKey[]>> = {
  frontend: ['angular', 'react', 'typescript'],
  backend: ['dotnet', 'java', 'python'],
  cloud: ['aws', 'azure', 'gitlab'],
}
/** Wordmark logos that need a wider box. */
const wideIcons: TechIconKey[] = ['dotnet']

/** Portrait in the hero. Off for now: the hero shows the text on the dark background. */
const SHOW_HERO_PHOTO = false

export default function HomePage() {
  const { t, lang } = useI18n()
  const h = t.home
  useDocumentTitle(t.common.meta.titles.home)

  return (
    <>
      <section
        aria-labelledby="hero-title"
        className={SHOW_HERO_PHOTO ? 'home-hero' : 'home-hero home-hero--no-photo'}
      >
        {SHOW_HERO_PHOTO && (
          <>
            {/* Soft white halo behind the cut-out portrait (bg → glow → img → shade → text). */}
            <div aria-hidden="true" className="home-hero__frame">
              <div className="home-hero__glow" />
            </div>
            {/* LCP image: eager, high priority. */}
            <img
              className="home-hero__photo"
              src={hero}
              srcSet={`${hero768} 768w, ${hero} 1536w`}
              sizes="100vw"
              width={1536}
              height={1024}
              alt={h.hero.photoAlt}
              fetchPriority="high"
              decoding="async"
            />
            <div aria-hidden="true" className="home-hero__shade" />
          </>
        )}
        <div className="container home-hero__content">
          <div className="home-hero__heading">
            <h1 id="hero-title" className="home-hero__title">
              {h.hero.title}
            </h1>
          </div>
          {SHOW_HERO_PHOTO ? (
            <p className="home-hero__intro">{h.hero.intro}</p>
          ) : (
            <div className="home-hero__aside">
              <p className="home-hero__intro">{h.hero.intro}</p>
              <div className="home-hero__actions">
                <Link className="home-hero__btn home-hero__btn--primary" to={paths.projects}>
                  {h.hero.ctaProjects}
                  <span aria-hidden="true">→</span>
                </Link>
                <Link className="home-hero__btn" to={paths.contact}>
                  {t.common.cta.link}
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>

      <section aria-label={h.highlights.ariaLabel} className="container home-highlights">
        <dl>
          {(['frontend', 'backend', 'experience', 'cloud'] as const).map((key) => {
            const item = h.highlights[key]
            const icons = highlightIcons[key as keyof typeof highlightIcons]
            return (
              <div key={key}>
                <dt className="label">{item.term}</dt>
                <dd>
                  {item.value}
                  {icons && (
                    <span aria-hidden="true" className="home-highlights__icons">
                      {icons.map((icon) => (
                        <span key={icon} className={wideIcons.includes(icon) ? 'is-wide' : undefined}>
                          <TechIconSvg
                            icon={icon}
                            surface="light"
                            size={24}
                            width={wideIcons.includes(icon) ? 31 : undefined}
                          />
                        </span>
                      ))}
                    </span>
                  )}
                </dd>
              </div>
            )
          })}
          <div>
            <dt className="label">{h.highlights.links.term}</dt>
            <dd className="home-highlights__links">
              <a className="ulink" href={site.github.href} {...externalLinkProps(site.github.href)}>
                {t.common.social.github}
              </a>
              <a className="ulink" href={site.linkedin.href} {...externalLinkProps(site.linkedin.href)}>
                {t.common.social.linkedin}
              </a>
            </dd>
          </div>
        </dl>
      </section>

      <section aria-labelledby="sobre-title" className="home-about">
        <div className="container home-about__inner">
          <div className="home-about__side">
            <h2 id="sobre-title" className="home-about__heading">
              {h.about.heading}
            </h2>
          </div>
          <div className="home-about__body">
            <p className="home-about__lead">{h.about.lead}</p>
            <p className="home-about__text">{h.about.body}</p>
            <Link className="ulink ulink--block home-about__link" to={paths.experience}>
              {h.about.link}
            </Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="works-title" className="container home-works">
        <div className="home-works__top">
          <h2 id="works-title" className="home-works__title">
            <span className="home-works__num">{h.works.number}</span>
            {h.works.title}
          </h2>
          <Link className="ulink ulink--block home-works__all" to={paths.projects}>
            {h.works.viewAll(pad2(projects.length))}
          </Link>
        </div>
        <ul className="home-works__list">
          {selectedWork.map((p) => (
            <li key={p.id} className={p.featured ? 'home-works__item--wide' : undefined}>
              <Link className="home-work" to={paths.projects}>
                <span className="home-work__media">
                  <img
                    src={p.img}
                    srcSet={p.srcSet}
                    sizes={p.featured ? '(min-width: 1280px) 1216px, 100vw' : '(min-width: 900px) 46vw, 100vw'}
                    alt={p.alt[lang]}
                    width={p.imgWidth}
                    height={p.imgHeight}
                    loading="lazy"
                    decoding="async"
                  />
                </span>
                <span className="home-work__meta">
                  <span>
                    <span className="home-work__num">{p.num}</span>
                    {p.name[lang]}
                  </span>
                  <span className="home-work__kind">
                    {p.cats.length ? `${p.kind[lang]} · ${p.cats.join(', ')}` : p.kind[lang]}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="ai-title" className="home-ai">
        <div className="container home-ai__inner">
          <div className="home-ai__top">
            <div className="home-ai__heading">
              <p className="home-ai__eyebrow">
                <span aria-hidden="true" className="dot" />
                {h.ai.eyebrow}
              </p>
              <h2 id="ai-title" className="home-ai__title">
                {h.ai.title}
              </h2>
            </div>
            <p className="home-ai__intro">{h.ai.intro}</p>
          </div>
          <ol className="home-ai__list">
            {h.ai.items.map((item, i) => (
              <li key={item.title}>
                <span aria-hidden="true" className="home-ai__num">
                  {pad2(i + 1)}
                </span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ol>
          <Link className="ulink ulink--block home-ai__link" to={`${paths.skills}#ai`}>
            {h.ai.link}
          </Link>
        </div>
      </section>

      <LetsTalkCta label={`${h.cta.number} ${t.common.cta.heading}`}>
        <dl className="cta__contacts">
          <div>
            <dt className="label">{t.common.social.email}</dt>
            <dd>
              <a className="ulink" href={emailHref}>
                {site.email}
              </a>
            </dd>
          </div>
          <div>
            <dt className="label">{t.common.social.phone}</dt>
            <dd>
              <a className="ulink" href={site.phone.href}>
                {site.phone.display}
              </a>
            </dd>
          </div>
          <div>
            <dt className="label">{t.common.social.whatsapp}</dt>
            <dd>
              <a className="ulink" href={whatsappHref(lang)} {...externalLinkProps(whatsappHref(lang))}>
                {site.whatsapp.display}
              </a>
            </dd>
          </div>
        </dl>
      </LetsTalkCta>
    </>
  )
}
