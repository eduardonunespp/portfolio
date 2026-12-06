/**
 * Articles written in Markdown: src/content/articles/<slug>.md
 *
 * Front matter (between the two `---` lines), one `key: value` per line:
 *   title:    required
 *   date:     required, YYYY-MM-DD
 *   lang:     en | pt (the language the article is written in; default en)
 *   summary:  one or two sentences for the list and the meta description
 *   tags:     comma-separated, e.g. System Design, SaaS
 *   linkedin: URL of the LinkedIn post (shows a "Read on LinkedIn" button)
 *
 * Files whose name starts with "_" (like _template.md) are never published.
 * The content is authored by the site owner (trusted), so the Markdown is rendered as-is.
 */
import { marked } from 'marked'
import type { Lang } from '../i18n/types'

export interface Article {
  slug: string
  title: string
  /** ISO date, YYYY-MM-DD. */
  date: string
  lang: Lang
  summary: string
  tags: string[]
  linkedin?: string
  /** Rendered HTML of the body. */
  html: string
  /** Estimated minutes at ~200 words per minute (minimum 1). */
  readingMinutes: number
}

const FRONT_MATTER = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/

/** Splits `--- key: value --- body` into its fields and the Markdown body. */
export function parseFrontMatter(raw: string): { data: Record<string, string>; body: string } {
  const match = FRONT_MATTER.exec(raw)
  if (!match) return { data: {}, body: raw }
  const data: Record<string, string> = {}
  for (const line of match[1].split(/\r?\n/)) {
    const i = line.indexOf(':')
    if (i <= 0) continue
    data[line.slice(0, i).trim()] = line
      .slice(i + 1)
      .trim()
      .replace(/^["']|["']$/g, '')
  }
  return { data, body: match[2] }
}

/** "../content/articles/system-design-101.md" → "system-design-101" */
export function slugFromPath(path: string): string {
  return path.split('/').pop()!.replace(/\.md$/, '')
}

/** Builds the article list from `{ path: rawMarkdown }`: skips drafts/invalid files, newest first. */
export function buildArticles(files: Record<string, string>): Article[] {
  const articles: Article[] = []
  for (const [path, raw] of Object.entries(files)) {
    const slug = slugFromPath(path)
    if (slug.startsWith('_')) continue
    const { data, body } = parseFrontMatter(raw)
    if (!data.title || !/^\d{4}-\d{2}-\d{2}$/.test(data.date ?? '')) continue
    const words = body.trim().split(/\s+/).filter(Boolean).length
    articles.push({
      slug,
      title: data.title,
      date: data.date,
      lang: data.lang === 'pt' ? 'pt' : 'en',
      summary: data.summary ?? '',
      tags: (data.tags ?? '')
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      linkedin: data.linkedin || undefined,
      html: marked.parse(body, { async: false }),
      readingMinutes: Math.max(1, Math.round(words / 200)),
    })
  }
  return articles.sort((a, b) => b.date.localeCompare(a.date))
}

const files = import.meta.glob('../content/articles/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>

export const articles: Article[] = buildArticles(files)

export function findArticle(slug: string | undefined): Article | undefined {
  return articles.find((a) => a.slug === slug)
}

/** "2027-01-15" → "15 Jan 2027" / "15 jan. 2027" (UTC, so it never shifts a day). */
export function formatArticleDate(date: string, lang: Lang): string {
  return new Intl.DateTimeFormat(lang === 'pt' ? 'pt-BR' : 'en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${date}T00:00:00Z`))
}
