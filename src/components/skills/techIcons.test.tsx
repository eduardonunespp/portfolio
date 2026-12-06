import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderApp } from '../../test/renderApp'
import { engineeringAreas } from './skillsData'
import { pillIcons, techIconColor, techIcons, type TechIconKey, type TechSurface } from './techIcons'

const mappedBadges = [
  'Angular', 'React', 'TS', '.NET', 'Java', 'Spring', 'Python', 'FastAPI',
  'SQL', 'EF', 'MySQL', 'RxJS', 'Query', 'AWS', 'GitLab',
]
const mappedPills = ['Angular Material', 'PrimeNG', 'Bootstrap', 'Nx Workspace', 'WhatsApp (Evolution API, Meta Cloud API)', 'Chatwoot']
// Pills whose text is translated: EN label → pt-BR label.
const ptPill: Record<string, string> = {
  'WhatsApp (Evolution API, Meta Cloud API)': 'WhatsApp (Evolution API, Cloud API oficial da Meta)',
}
const textOnly = [
  'Metronic', 'Design patterns', 'Scalable architecture', 'Performance optimization', 'Code review', 'Mentoring',
  'ECS Fargate', 'Lambda', 'S3', 'CI/CD pipelines', 'Amadeus GDS', 'NDC', 'SOAP/XML', 'Multi-tenant SaaS', 'RBAC',
]

function engineering() {
  return screen.getByRole('region', { name: /Engineering|Engenharia/ })
}

/** The badge/pill whose text is exactly `text` (the .NET label sits in an sr-only span). */
function itemByText(text: string) {
  const items = within(engineering())
    .getAllByRole('listitem')
    .filter((li) => li.textContent === text)
  expect(items, text).toHaveLength(1)
  return items[0]
}

describe('Skills technology icons', () => {
  it.each([...mappedBadges, ...mappedPills])('renders a decorative svg for %s', (label) => {
    renderApp('/skills')
    const item = itemByText(label)
    const svg = item.querySelector('svg')
    expect(svg).not.toBeNull()
    expect(svg).toHaveAttribute('aria-hidden', 'true')
    expect(svg).toHaveAttribute('focusable', 'false')
    expect(svg?.querySelector('path')?.getAttribute('d')).toBeTruthy()
    // The label alone stays the accessible text.
    expect(item.textContent).toBe(label)
  })

  it.each(mappedBadges.filter((l) => l !== '.NET'))('renders the %s badge logo at 28px', (label) => {
    renderApp('/skills')
    const svg = itemByText(label).querySelector('svg')!
    expect(svg).toHaveAttribute('width', '28')
    expect(svg).toHaveAttribute('height', '28')
    expect(svg).not.toHaveAttribute('preserveAspectRatio')
  })

  it('renders the .NET badge icon-only: wider wordmark logo, label kept for screen readers', () => {
    renderApp('/skills')
    const item = itemByText('.NET')
    expect(item).toHaveClass('skill__badge--icon-only')
    const svg = item.querySelector('svg')!
    expect(svg).toHaveAttribute('width', '36')
    expect(svg).toHaveAttribute('height', '28')
    expect(svg).toHaveAttribute('preserveAspectRatio', 'xMidYMid slice')
    expect(svg).toHaveAttribute('aria-hidden', 'true')
    expect(within(item).getByText('.NET')).toHaveClass('sr-only')
    // Only .NET gets this treatment.
    expect(engineering().querySelectorAll('.skill__badge--icon-only, .sr-only')).toHaveLength(2)
  })

  it.each(mappedPills)('renders the %s pill logo at 22px', (label) => {
    renderApp('/skills')
    const svg = itemByText(label).querySelector('svg')!
    expect(svg).toHaveAttribute('width', '22')
    expect(svg).toHaveAttribute('height', '22')
  })

  it.each(textOnly)('keeps %s text-only', (label) => {
    renderApp('/skills')
    expect(itemByText(label).querySelector('svg')).toBeNull()
  })

  it('adds no icons to the AI section', () => {
    renderApp('/skills')
    const ai = screen.getByRole('region', { name: 'AI & agents' })
    expect(ai.querySelector('svg')).toBeNull()
  })

  it('keeps pt-BR labels unchanged and still shows the icons', async () => {
    const user = userEvent.setup()
    renderApp('/skills')
    await user.click(screen.getByRole('button', { name: 'Ver em português' }))
    for (const label of [...mappedBadges, ...mappedPills.map((l) => ptPill[l] ?? l)]) {
      expect(itemByText(label).querySelector('svg[aria-hidden="true"]')).not.toBeNull()
    }
    expect(itemByText('Padrões de projeto').querySelector('svg')).toBeNull()
    expect(itemByText('Testes unitários').querySelector('svg')).toBeNull()
  })

  // Expected fill per badge/pill background (light = #F5F5F5 primary badge, dark = #222 badge or pill on card).
  const expectedFill: [string, string][] = [
    ['Angular', '#DD0031'],
    ['React', '#087EA4'],
    ['TS', '#3178C6'],
    ['.NET', '#512BD4'],
    ['Java', '#ED8B00'],
    ['Spring', '#6DB33F'],
    ['Python', '#3776AB'],
    ['FastAPI', '#009688'],
    ['MySQL', '#4479A1'],
    ['AWS', '#FF9900'],
    ['GitLab', '#FC6D26'],
    ['PrimeNG', '#DD0031'],
    ['WhatsApp (Evolution API, Meta Cloud API)', '#25D366'],
    ['Chatwoot', '#1F93FF'],
    ['SQL', '#CC2927'],
    ['EF', '#9B7CF5'],
    ['RxJS', '#B7178C'],
    ['Query', '#FF4154'],
    ['Angular Material', '#FFA726'],
    ['Bootstrap', '#7952B3'],
    ['Nx Workspace', '#FFFFFF'],
  ]

  it.each(expectedFill)('fills %s with its brand colour for its background (%s)', (label, fill) => {
    renderApp('/skills')
    const svg = itemByText(label).querySelector('svg')!
    expect(svg.getAttribute('fill')?.toUpperCase()).toBe(fill)
    expect(svg).not.toHaveClass('tech-icon--brand')
    expect(svg.getAttribute('style')).toBeNull()
  })

  it('keeps every icon at least ~2:1 against the background it is rendered on', () => {
    const bg: Record<TechSurface, string> = { light: '#F5F5F5', dark: '#222222' }
    const usages: [TechIconKey, TechSurface][] = [
      ...engineeringAreas.flatMap((area) =>
        (area.tech ?? []).flatMap((t) => (t.icon ? [[t.icon, t.primary ? 'light' : 'dark'] as [TechIconKey, TechSurface]] : [])),
      ),
      ...[...new Set(Object.values(pillIcons))].map((key) => [key, 'dark'] as [TechIconKey, TechSurface]),
      // Home highlights (light surface), only the logos not already used above.
      ...(['mcp', 'claude'] as TechIconKey[]).map((key) => [key, 'light'] as [TechIconKey, TechSurface]),
    ]
    expect(usages).toHaveLength(Object.keys(techIcons).length)
    for (const [key, surface] of usages) {
      expect(contrast(techIconColor(key, surface), bg[surface]), `${key} on ${surface}`).toBeGreaterThanOrEqual(2)
    }
  })

  it('keeps the CRMundi-stack icons at 3:1 or more on their background', () => {
    const newIcons: TechIconKey[] = ['python', 'fastapi', 'mysql', 'aws', 'gitlab', 'primeng', 'whatsapp', 'chatwoot']
    for (const key of newIcons) {
      expect(contrast(techIconColor(key, 'dark'), '#222222'), key).toBeGreaterThanOrEqual(3)
    }
  })

  it('has path data for every mapped icon', () => {
    for (const icon of Object.values(techIcons)) {
      expect(icon.path.length).toBeGreaterThan(20)
      expect(icon.viewBox).toMatch(/^0 0 \d+ \d+$/)
    }
  })
})

function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const v = parseInt(hex.slice(i, i + 2), 16) / 255
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}
