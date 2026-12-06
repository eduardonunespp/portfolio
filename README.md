# Portfolio — Carlos Eduardo

Personal portfolio site (EN/PT). Full Stack Developer — Angular, React, .NET, Java, AI agents & MCP.

- Stack: Vite + React + TypeScript (strict), react-router-dom, plain CSS
- Design reference: `design/reference/*.dc.html` (original canvas pages). Screenshots live in `src/assets/`.

## Setup

Requires Node 24+ / npm 11+.

```bash
npm install
cp .env.example .env      # optional, see "Contact form" below
npm run dev               # http://localhost:5173
```

| Script            | What it does                          |
| ----------------- | ------------------------------------- |
| `npm run dev`     | Vite dev server                       |
| `npm run build`   | Type-check (`tsc -b`) + production build to `dist/` |
| `npm run preview` | Serve the built `dist/` locally       |
| `npm run lint`    | oxlint (warnings fail the run)        |
| `npm run test`    | Vitest + React Testing Library (once) |
| `npm run test:watch` | Vitest in watch mode               |

## Where to edit content

| What | Where |
| ---- | ----- |
| Email, phone, WhatsApp, GitHub, LinkedIn, contact endpoint | `src/config/site.ts` (single file; the WhatsApp greeting text lives in `src/i18n/<lang>/common.ts`) |
| Page copy (EN / pt-BR) | `src/i18n/en/<area>.ts` and `src/i18n/pt/<area>.ts` |
| Projects (names, descriptions, screenshots) | `src/data/projects.ts` + `src/assets/projects/` |
| Colors, fonts, spacing tokens | `src/styles/tokens.css` |
| Routes and page theme (light/dark, overlay header) | `src/routes.tsx` (+ paths in `src/paths.ts`) |
| Articles | `src/content/articles/<slug>.md` (see *Writing an article*) |

**Hero photo:** `src/assets/hero.webp` (1536w) and `src/assets/hero-768.webp` (768w), imported by `src/pages/HomePage.tsx` and served with `srcset`. To replace it, export a new portrait to both files (e.g. `cwebp -q 85 -alpha_q 100 photo.png -o src/assets/hero.webp` and the same with `-resize 768 0` for the small one); a larger original (≥ 2880px wide) gives a sharper result on high-DPI screens.

### Project screenshots

Each project uses two WebP files in `src/assets/projects/`: `<id>.webp` (2400px wide) and `<id>-1200.webp`
(1200px wide), served with `srcset` so phones get the small file and retina desktops the large one.
They are shown in a browser frame at **16:9**, cropped from the top (`object-position: top center`).

Source images: **≥ 2400px wide, ~16:9**, PNG. Keep the originals out of the repo and convert with
[`cwebp`](https://developers.google.com/speed/webp/docs/cwebp) (`brew install webp`):

```sh
cwebp -q 82 -resize 2400 0 sysled-original.png -o src/assets/projects/sysled.webp
cwebp -q 82 -resize 1200 0 sysled-original.png -o src/assets/projects/sysled-1200.webp
```

**Projects with several screenshots** (e.g. CRMundi) list them in `images` (first = cover) and use
`<name>-<view>.webp` / `<name>-<view>-1200.webp`. A project with `featured: true` is shown as the gallery block
at the top of `/projects` and as the wide card on Home.

**Redacting production screenshots (CRMundi):** the originals are real production screens and must never be
committed. Blur/box the private data first with the reproducible script (box coordinates live in it), using a
throwaway venv so Pillow never becomes a project dependency:

```sh
python3 -m venv /tmp/redact-venv && /tmp/redact-venv/bin/pip install pillow
/tmp/redact-venv/bin/python scripts/redact-crmundi.py ../portfolio-wt/incoming   # writes crmundi-*-redacted.png
for n in chat selfbooking gerente; do
  cwebp -q 82 -resize 2400 0 ../portfolio-wt/incoming/crmundi-$n-redacted.png -o src/assets/projects/crmundi-$n.webp
  cwebp -q 82 -resize 1200 0 ../portfolio-wt/incoming/crmundi-$n-redacted.png -o src/assets/projects/crmundi-$n-1200.webp
done
```

Check every redacted image at full size before converting; if a new screenshot has a different layout, update
the coordinates in the script.

Replacing a screenshot is a pure file swap at the same paths. If the height changes, update
`imgWidth` / `imgHeight` in `src/data/projects.ts` (`webpinfo <file>` prints them). Aim for < 250 KB per 2400w file.

### Contact form

No backend. Messages are delivered by [FormSubmit](https://formsubmit.co) (no account): the form POSTs JSON
(`name`, `email`, `message`, `_subject`, `_template: "table"`, `_captcha: "false"`) with `Accept: application/json`
to `https://formsubmit.co/ajax/eduardodevssh@gmail.com`.

- **One-time activation:** the first real submission makes FormSubmit send an activation email to
  `eduardodevssh@gmail.com`. Click the link in it once; until then, messages are not delivered.
- **Spam:** a hidden honeypot field (`_honey`) is included; if a bot fills it, the form shows success and sends nothing.
- **Errors:** a non-2xx response or a JSON `success: "false"` shows the error state with an "email me directly" `mailto:` link.
- **Override:** set `VITE_CONTACT_ENDPOINT` to another FormSubmit/Formspree-compatible URL, or to an empty string to skip the POST
  and open a pre-filled `mailto:` instead (see `.env.example`).
- Tests mock `fetch`; never point automated checks at the real endpoint.

## Writing an article

1. Copy `src/content/articles/_template.md` to `src/content/articles/<slug>.md`. The file name is the URL:
   `/articles/<slug>`. Files starting with `_` are never published.
2. Fill the front matter: `title`, `date` (YYYY-MM-DD), `lang` (`en` or `pt`), `summary`, `tags`
   (comma-separated) and, once it is posted, `linkedin` (the post URL, which adds a "Read on LinkedIn" button).
3. Write the body in Markdown (headings, lists, links, code blocks, quotes, images).
4. Commit and open a PR. When it is merged, Vercel publishes the article.

The list is sorted newest first. While there are no articles, `/articles` shows a "Coming soon" card with the
planned topics (`src/i18n/<lang>/articles.ts`).

## Deploying (SPA fallback)

This is a client-side routed SPA (`/experience`, `/skills`, …). The host must serve `index.html` for unknown paths:

- **Netlify:** add `public/_redirects` with `/*  /index.html  200`
- **Vercel:** `vercel.json` → `{ "rewrites": [{ "source": "/(.*)", "destination": "/" }] }`
- **Nginx:** `try_files $uri /index.html;`
- **GitHub Pages:** copy `dist/index.html` to `dist/404.html` after building.

## Contributing

### Project layout

```
src/
  App.tsx            route tree (wrapped by BrowserRouter in main.tsx, MemoryRouter in tests)
  routes.tsx         { path, element, theme: 'light' | 'dark', header?: 'overlay' }
  paths.ts           route paths + nav order
  config/site.ts     all personal data / placeholders
  data/projects.ts   project data (localized fields as { en, pt })
  components/        shared: Layout, Header, Footer, SkipLink, ScrollManager, PageHeader, LetsTalkCta
  pages/             one file per page: <Name>Page.tsx (default export) + optional <Name>Page.css
  i18n/              I18nProvider, useI18n, en/ + pt/ dictionaries split per area
  hooks/             useDocumentTitle
  styles/            tokens.css (design tokens), global.css (shared component styles)
  test/              Vitest setup + renderApp() helper
```

### Where page copy lives / adding a page dictionary

Copy is split per area so pages can be worked on in parallel:
`common` (nav, footer, CTA, page titles), `home`, `experience`, `skills`, `projects`, `contact`.

1. Fill `src/i18n/en/<area>.ts` — it is the source of truth and exports the type:
   `export const <area> = { … }` + `export type <Area>Dict = typeof <area>`.
2. Mirror it in `src/i18n/pt/<area>.ts`, typed `: <Area>Dict` — TypeScript fails the build if a key is missing.
3. Read it in the page with `const { t } = useI18n()` → `t.<area>.…`.

A brand-new area: add the two files, then register them in `src/i18n/en/index.ts` and `src/i18n/pt/index.ts`.
Dynamic strings are plain functions in the dictionary (e.g. `viewAll: (count: string) => …`).

### Component conventions

- Pages: `src/pages/<Name>Page.tsx`, `export default`, call `useDocumentTitle(t.common.meta.titles.<page>)`.
  Page-only styles go in `src/pages/<Name>Page.css` (imported by the page); prefix classes with the page name.
- Shared components: named exports in `src/components/`. They take **no theme props** — `Layout` sets
  `data-theme` on the `.pf` wrapper from `routes.tsx`, and CSS variables (`--ink`, `--paper`, `--muted`, `--line`, …)
  flip under `[data-theme='dark']`. The footer is always the inverse of the page theme.
- `Layout` already renders `<main id="conteudo">`; pages render their content plus `<LetsTalkCta />` where the design has it.
- Inner pages: wrap content in `<div className="container page">` and start with `<PageHeader eyebrow title aside? />`.
- Use the tokens (`var(--accent)`, `var(--muted)`, …) instead of hex values; one-off shades stay in the page CSS.
- Links to routes use `<Link>`; in-page anchors work via the URL hash (`/skills#ai`, `#topo`) thanks to `ScrollManager`.
- Keep the `prefers-reduced-motion` rule in mind: transitions only, no JS animation.
- Tests live next to the code (`*.test.tsx`); use `renderApp(path)` from `src/test/renderApp.tsx` for page-level tests.
- Before committing: `npm run lint && npm run test && npm run build`.
