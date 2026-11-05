import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderApp } from '../test/renderApp'

describe('Skills page', () => {
  it('renders on the dark theme with the intro and stats', () => {
    const { container } = renderApp('/skills')
    expect(container.querySelector('.pf')).toHaveAttribute('data-theme', 'dark')
    expect(
      screen.getByRole('heading', { level: 1, name: 'AI agents and the stack behind every delivery.' }),
    ).toBeInTheDocument()
    expect(screen.getByText('Areas').nextElementSibling).toHaveTextContent('11')
    expect(screen.getByText('Core stacks').nextElementSibling).toHaveTextContent('03')
  })

  it('has the AI section with id "ai" (target of /skills#ai) and its 4 cards', () => {
    renderApp('/skills#ai')
    const ai = screen.getByRole('region', { name: 'AI & agents' })
    expect(ai).toHaveAttribute('id', 'ai')
    expect(within(ai).getAllByRole('article')).toHaveLength(4)
    expect(within(ai).getByRole('list', { name: 'Core technologies' })).toHaveTextContent('MCPAgentsLLMs')
  })

  it('lists the 10 engineering areas, numbered in order', () => {
    renderApp('/skills')
    const eng = screen.getByRole('region', { name: /Engineering/ })
    expect(within(eng).getByText('10 areas')).toBeInTheDocument()
    const cards = within(eng).getAllByRole('article')
    expect(cards).toHaveLength(10)
    expect(cards.map((c) => c.querySelector('.skill__num')?.textContent)).toEqual(
      ['01', '02', '03', '04', '05', '06', '07', '08', '09', '10'],
    )
    expect(within(cards[7]).getByRole('heading', { name: 'People & collaboration' })).toBeInTheDocument()
    expect(within(cards[8]).getByRole('heading', { name: 'Cloud & DevOps' })).toBeInTheDocument()
    expect(within(cards[9]).getByRole('heading', { name: 'Integrations & APIs' })).toBeInTheDocument()
  })

  it('shows the CRMundi stack: new badges, pills and descriptions', () => {
    renderApp('/skills')
    const eng = screen.getByRole('region', { name: /Engineering/ })
    const card = (title: string) => within(eng).getByRole('heading', { name: title }).closest('article')!
    const badges = (title: string) =>
      within(within(card(title)).getByRole('list', { name: 'Core technologies' }))
        .getAllByRole('listitem')
        .map((li) => li.textContent)
    const pills = (title: string) =>
      [...card(title).querySelectorAll('.skills-pills li')].map((li) => li.textContent)

    expect(badges('Back-end')).toEqual(['.NET', 'Java', 'Spring', 'Python', 'FastAPI'])
    expect(card('Back-end')).toHaveTextContent('Java 17/Spring Boot and Python/FastAPI')
    expect(badges('Databases')).toEqual(['SQL', 'EF', 'MySQL'])
    expect(card('Databases')).toHaveTextContent('one schema per tenant')
    expect(card('Front-end')).toHaveTextContent('Angular 20')
    expect(pills('UI & styling')).toContain('PrimeNG')
    expect(badges('Cloud & DevOps')).toEqual(['AWS', 'GitLab'])
    expect(pills('Cloud & DevOps')).toEqual(['ECS Fargate', 'Lambda', 'S3', 'CI/CD pipelines'])
    expect(pills('Integrations & APIs')).toEqual([
      'WhatsApp (Evolution API, Cloud API)',
      'Chatwoot',
      'Amadeus GDS',
      'NDC',
      'SOAP/XML',
      'Multi-tenant SaaS',
      'RBAC',
    ])
  })

  it('renders pt-BR copy', async () => {
    const user = userEvent.setup()
    renderApp('/skills')
    await user.click(screen.getByRole('button', { name: 'Ver em português' }))
    expect(screen.getByRole('region', { name: 'IA & agentes' })).toHaveAttribute('id', 'ai')
    expect(screen.getByText('10 áreas')).toBeInTheDocument()
    expect(screen.getByText('Áreas').nextElementSibling).toHaveTextContent('11')
    expect(screen.getByRole('heading', { name: 'Integrações & APIs' })).toBeInTheDocument()
    expect(screen.getByText('Pipelines de CI/CD', { selector: 'li' })).toBeInTheDocument()
    expect(screen.getByText('SaaS multi-tenant', { selector: 'li' })).toBeInTheDocument()
    expect(screen.getAllByRole('list', { name: 'Tecnologias principais' }).length).toBeGreaterThan(0)
  })
})
