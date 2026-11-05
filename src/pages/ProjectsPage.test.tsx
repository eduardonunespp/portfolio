import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { projects } from '../data/projects'
import { renderApp } from '../test/renderApp'

function list() {
  return screen.getAllByRole('list').find((l) => l.classList.contains('projects-list'))!
}

describe('Projects page', () => {
  it('renders exactly SysLed and SysRa, in order and numbered 01–02', () => {
    renderApp('/projects')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('From ERPs to marketplaces, built end to end.')
    expect(projects.map((p) => p.id)).toEqual(['sysled', 'sysra'])
    const titles = within(list()).getAllByRole('heading', { level: 2 }).map((h) => h.textContent)
    expect(titles).toEqual(['01SysLed', '02SysRa'])
    expect(screen.getByText('02 projects')).toBeInTheDocument()
  })

  it('has no technology filter and no outbound links in the project list', () => {
    renderApp('/projects')
    expect(screen.queryByRole('group', { name: /Filter by technology/ })).not.toBeInTheDocument()
    expect(within(list()).queryAllByRole('link')).toHaveLength(0)
    expect(screen.queryByText(/^Visit/)).not.toBeInTheDocument()
  })

  it('shows each screenshot in a browser frame with alt text and a responsive srcset', () => {
    renderApp('/projects')
    const articles = within(list()).getAllByRole('article')
    expect(articles).toHaveLength(2)
    for (const article of articles) {
      expect(article.querySelector('.work__frame > .work__bar[aria-hidden="true"]')).not.toBeNull()
    }
    const sysled = screen.getByRole('img', { name: 'SysLed sign-in screen' })
    expect(sysled).toHaveAttribute('srcset', expect.stringMatching(/1200w, .+ 2400w$/))
    expect(sysled).toHaveAttribute('sizes', '(min-width: 1000px) 58vw, 100vw')
    expect(sysled).toHaveAttribute('width', '2400')
    expect(screen.getByRole('img', { name: 'SysRa landing page' })).toBeInTheDocument()
  })

  it('translates the page to pt-BR', async () => {
    const user = userEvent.setup()
    renderApp('/projects')
    await user.click(screen.getByRole('button', { name: 'Ver em português' }))
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('De ERPs a marketplaces, construídos de ponta a ponta.')
    expect(screen.getByText('02 projetos')).toBeInTheDocument()
    expect(screen.getByRole('img', { name: 'Tela de login do SysLed' })).toBeInTheDocument()
    expect(screen.getByRole('img', { name: 'Página inicial do SysRa' })).toBeInTheDocument()
    expect(screen.getByText('Gestão')).toBeInTheDocument()
    expect(document.title).toBe('Projetos — Carlos Eduardo')
  })
})
