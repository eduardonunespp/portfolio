import { buildArticles, formatArticleDate, parseFrontMatter, slugFromPath } from './articles'

const md = (front: string, body = 'Hello **world**.') => `---\n${front}\n---\n${body}`

describe('articles data', () => {
  it('parses front matter and keeps the body', () => {
    const { data, body } = parseFrontMatter(md('title: "System design: caching"\ndate: 2027-01-15'))
    expect(data).toEqual({ title: 'System design: caching', date: '2027-01-15' })
    expect(body).toBe('Hello **world**.')
  })

  it('derives the slug from the file name', () => {
    expect(slugFromPath('../content/articles/multi-tenant-saas.md')).toBe('multi-tenant-saas')
  })

  it('builds articles newest first, skips _drafts and files without title/date', () => {
    const list = buildArticles({
      '../content/articles/old.md': md('title: Old\ndate: 2027-01-01\nlang: pt\ntags: SaaS, MySQL'),
      '../content/articles/new.md': md('title: New\ndate: 2027-03-01\nlinkedin: https://linkedin.com/x'),
      '../content/articles/_template.md': md('title: Template\ndate: 2027-05-01'),
      '../content/articles/broken.md': md('title: No date'),
    })
    expect(list.map((a) => a.slug)).toEqual(['new', 'old'])
    expect(list[0]).toMatchObject({ lang: 'en', linkedin: 'https://linkedin.com/x', readingMinutes: 1 })
    expect(list[1]).toMatchObject({ lang: 'pt', tags: ['SaaS', 'MySQL'] })
    expect(list[1].html).toContain('<strong>world</strong>')
  })

  it('formats dates per language without shifting the day', () => {
    expect(formatArticleDate('2027-01-15', 'en')).toBe('15 Jan 2027')
    expect(formatArticleDate('2027-01-15', 'pt')).toMatch(/^15 de jan\.? de 2027$|^15 jan\.? 2027$/)
  })
})
