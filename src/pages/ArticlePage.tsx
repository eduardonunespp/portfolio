import { Link, Navigate, useParams } from 'react-router-dom'
import { externalLinkProps } from '../config/site'
import { findArticle, formatArticleDate } from '../data/articles'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useI18n } from '../i18n/useI18n'
import { paths } from '../paths'
import './ArticlesPage.css'

export default function ArticlePage() {
  const { slug } = useParams()
  const article = findArticle(slug)
  const { t, lang } = useI18n()
  const a = t.articles
  useDocumentTitle(article ? `${article.title} — Carlos Eduardo` : t.common.meta.titles.articles)

  if (!article) return <Navigate to={paths.articles} replace />

  return (
    <article className="container page article" lang={article.lang === 'pt' ? 'pt-BR' : 'en'}>
      <Link className="ulink article__back" to={paths.articles}>
        <span aria-hidden="true">←</span> {a.back}
      </Link>
      <header className="article__header">
        <p className="article-card__meta">
          <time dateTime={article.date}>{formatArticleDate(article.date, lang)}</time>
          <span aria-hidden="true">·</span>
          {a.readingTime(article.readingMinutes)}
        </p>
        <h1 className="article__title">{article.title}</h1>
        {article.summary && <p className="article__summary">{article.summary}</p>}
        {article.tags.length > 0 && (
          <ul aria-label={a.tagsLabel} className="article-card__tags">
            {article.tags.map((tag) => (
              <li key={tag} className="article-tag">
                {tag}
              </li>
            ))}
          </ul>
        )}
      </header>
      {/* Owner-authored Markdown from src/content/articles (trusted). */}
      <div className="prose" dangerouslySetInnerHTML={{ __html: article.html }} />
      {article.linkedin && (
        <a className="articles-btn article__linkedin" href={article.linkedin} {...externalLinkProps(article.linkedin)}>
          {a.readOnLinkedIn}
          <span aria-hidden="true">→</span>
        </a>
      )}
    </article>
  )
}
