---
title: Designing a multi-tenant SaaS: one schema per tenant
date: 2027-01-15
lang: en
summary: Why CRMundi isolates every travel agency in its own MySQL schema, and what that costs.
tags: System Design, SaaS, MySQL
linkedin: https://www.linkedin.com/posts/your-post-url
---

Files starting with `_` are never published. Copy this file to `src/content/articles/<slug>.md`
(the slug becomes the URL: `/articles/<slug>`), edit the front matter above and write in Markdown.

## A section

Regular paragraphs, **bold**, `inline code`, [links](https://example.com) and lists:

- One
- Two

```ts
// Code blocks keep their formatting.
const tenant = await resolveTenant(request)
```

> Quotes work too.
