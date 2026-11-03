import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderApp } from '../../test/renderApp'
import { techIcons } from './techIcons'

const mappedBadges = ['Angular', 'React', 'TS', '.NET', 'Java', 'Spring', 'SQL', 'EF', 'RxJs', 'Query']
const mappedPills = ['Angular Material', 'Bootstrap', 'Nx Workspace']
const textOnly = ['Metronic', 'Design patterns', 'Scalable architecture', 'Performance optimization', 'Code review', 'Mentoring']

function engineering() {
  return screen.getByRole('region', { name: /Engineering|Engenharia/ })
}

function itemByText(text: string) {
  const el = within(engineering()).getByText(text, { selector: 'li' })
  return el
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
    expect(item).toHaveTextContent(new RegExp(`^${label.replace('.', '\\.')}$`))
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
    for (const label of [...mappedBadges, ...mappedPills]) {
      expect(itemByText(label).querySelector('svg[aria-hidden="true"]')).not.toBeNull()
    }
    expect(itemByText('Padrões de projeto').querySelector('svg')).toBeNull()
    expect(itemByText('Testes unitários').querySelector('svg')).toBeNull()
  })

  it('has path data for every mapped icon', () => {
    for (const icon of Object.values(techIcons)) {
      expect(icon.path.length).toBeGreaterThan(20)
      expect(icon.viewBox).toMatch(/^0 0 \d+ \d+$/)
    }
  })
})
