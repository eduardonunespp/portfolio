import { Link } from 'react-router-dom'
import { PageHeader } from '../components/PageHeader'
import { externalLinkProps, site } from '../config/site'
import { articles, formatArticleDate } from '../data/articles'
import { pad2 } from '../data/projects'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useI18n } from '../i18n/useI18n'
import { paths } from '../paths'
import './ArticlesPage.css'

export default function ArticlesPage() {
  const { t, lang } = useI18n()
  const a = t.articles
  useDocumentTitle(t.common.meta.titles.articles)

  return (
    <div className="container page articles-page">
      <PageHeader eyebrow={a.eyebrow} title={a.title} />

      {articles.length === 0 ? (
        <section aria-labelledby="articles-empty-title" className="articles-empty">
          <p className="articles-empty__badge">
            <span aria-hidden="true" className="dot" />
            {a.empty.badge}
          </p>
          <h2 id="articles-empty-title" className="articles-empty__title">
            {a.empty.title}
          </h2>
          <p className="articles-empty__text">{a.empty.text}</p>
          <h3 className="label articles-empty__label">{a.empty.topicsLabel}</h3>
          <ul className="articles-empty__topics">
            {a.empty.topics.map((topic) => (
              <li key={topic}>{topic}</li>
            ))}
          </ul>
          <a className="articles-btn" href={site.linkedin.href} {...externalLinkProps(site.linkedin.href)}>
            {a.empty.follow}
            <span aria-hidden="true">→</span>
          </a>
        </section>
      ) : (
        <>
          <p className="articles-count">{a.count(pad2(articles.length), articles.length)}</p>
          <ul className="articles-list">
            {articles.map((article) => (
              <li key={article.slug}>
                <Link className="article-card" to={`${paths.articles}/${article.slug}`} lang={article.lang === 'pt' ? 'pt-BR' : 'en'}>
                  <span className="article-card__meta">
                    <time dateTime={article.date}>{formatArticleDate(article.date, lang)}</time>
                    <span aria-hidden="true">·</span>
                    {a.readingTime(article.readingMinutes)}
                    {article.lang !== lang && (
                      <>
                        <span aria-hidden="true">·</span>
                        {a.writtenIn[article.lang]}
                      </>
                    )}
                  </span>
                  <span className="article-card__title">{article.title}</span>
                  {article.summary && <span className="article-card__summary">{article.summary}</span>}
                  {article.tags.length > 0 && (
                    <span className="article-card__tags">
                      {article.tags.map((tag) => (
                        <span key={tag} className="article-tag">
                          {tag}
                        </span>
                      ))}
                    </span>
                  )}
                  <span className="article-card__more">
                    {a.readMore} <span aria-hidden="true">→</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  )
}
