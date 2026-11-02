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
    expect(screen.getByText('Areas').nextElementSibling).toHaveTextContent('09')
    expect(screen.getByText('Core stacks').nextElementSibling).toHaveTextContent('03')
  })

  it('has the AI section with id "ai" (target of /skills#ai) and its 4 cards', () => {
    renderApp('/skills#ai')
    const ai = screen.getByRole('region', { name: 'AI & agents' })
    expect(ai).toHaveAttribute('id', 'ai')
    expect(within(ai).getAllByRole('article')).toHaveLength(4)
    expect(within(ai).getByRole('list', { name: 'Core technologies' })).toHaveTextContent('MCPAgentsLLMs')
  })

  it('lists the 8 engineering areas', () => {
    renderApp('/skills')
    const eng = screen.getByRole('region', { name: /Engineering/ })
    expect(within(eng).getByText('08 areas')).toBeInTheDocument()
    expect(within(eng).getAllByRole('article')).toHaveLength(8)
    expect(within(eng).getByRole('heading', { name: 'People & collaboration' })).toBeInTheDocument()
  })

  it('renders pt-BR copy', async () => {
    const user = userEvent.setup()
    renderApp('/skills')
    await user.click(screen.getByRole('button', { name: 'Ver em português' }))
    expect(screen.getByRole('region', { name: 'IA & agentes' })).toHaveAttribute('id', 'ai')
    expect(screen.getByText('08 áreas')).toBeInTheDocument()
    expect(screen.getAllByRole('list', { name: 'Tecnologias principais' }).length).toBeGreaterThan(0)
  })
})
