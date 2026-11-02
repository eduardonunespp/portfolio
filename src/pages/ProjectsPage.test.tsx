import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { filterProjects, projects } from '../data/projects'
import { renderApp } from '../test/renderApp'

const expected: [label: string, count: number, countLabel: string][] = [
  ['All', 8, '08 projects'],
  ['React', 2, '02 projects'],
  ['Angular', 1, '01 project'],
  ['.NET', 2, '02 projects'],
  ['Java', 1, '01 project'],
]

function grid() {
  return screen.getAllByRole('list').find((l) => l.classList.contains('projects-grid'))!
}

describe('Projects page', () => {
  it('renders the intro and all 8 projects by default', () => {
    renderApp('/projects')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('From ERPs to marketplaces, built end to end.')
    expect(within(grid()).getAllByRole('article')).toHaveLength(8)
    expect(screen.getByRole('button', { name: 'All' })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByText('08 projects')).toHaveAttribute('aria-live', 'polite')
  })

  it.each(expected)('filter "%s" shows %i project(s) and updates the live count', async (label, count, countLabel) => {
    const user = userEvent.setup()
    renderApp('/projects')
    const group = screen.getByRole('group', { name: 'Filter by technology' })

    await user.click(within(group).getByRole('button', { name: label }))

    expect(within(grid()).getAllByRole('article')).toHaveLength(count)
    expect(screen.getByText(countLabel)).toBeInTheDocument()
    for (const button of within(group).getAllByRole('button')) {
      expect(button).toHaveAttribute('aria-pressed', String(button.textContent === label))
    }
  })

  it('keeps design order and numbering when filtering', async () => {
    const user = userEvent.setup()
    renderApp('/projects')
    await user.click(screen.getByRole('button', { name: '.NET' }))
    const titles = within(grid()).getAllByRole('heading', { level: 2 }).map((h) => h.textContent)
    expect(titles).toEqual(['02SysRa', '03Peça Boa'])
  })

  it('shows the visit link only for projects with hasLink', () => {
    renderApp('/projects')
    expect(screen.getByRole('link', { name: 'Visit SysLed' })).toHaveAttribute('href', '#')
    const pecaBoa = within(grid()).getAllByRole('article')[2]
    expect(within(pecaBoa).queryByRole('link')).not.toBeInTheDocument()
  })

  it('translates the page to pt-BR', async () => {
    const user = userEvent.setup()
    renderApp('/projects')
    await user.click(screen.getByRole('button', { name: 'Ver em português' }))
    expect(screen.getByRole('group', { name: 'Filtrar por tecnologia' })).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Java' }))
    expect(screen.getByText('01 projeto')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Visitar SysLed' })).toBeInTheDocument()
    expect(document.title).toBe('Projetos — Carlos Eduardo')
  })
})

describe('filterProjects', () => {
  it('returns every project for All and only matching ones otherwise', () => {
    expect(filterProjects(projects, 'All')).toHaveLength(projects.length)
    expect(filterProjects(projects, 'Java').map((p) => p.id)).toEqual(['sysled'])
  })
})
