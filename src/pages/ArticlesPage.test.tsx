import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderApp } from '../test/renderApp'

describe('ArticlesPage', () => {
  it('is in the main navigation, between Projects and Contact', () => {
    renderApp('/articles')
    const nav = screen.getByRole('navigation', { name: 'Main' })
    const labels = within(nav)
      .getAllByRole('link')
      .map((a) => a.textContent)
    expect(labels).toEqual(['Home', 'Experience', 'Skills', 'Projects', 'Articles', 'Contact'])
  })

  it('shows the coming-soon state with planned topics and a LinkedIn link while there are no articles', () => {
    renderApp('/articles')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Notes on system design and building software.')
    expect(screen.getByText('Coming soon')).toBeInTheDocument()
    expect(screen.getByText('Multi-tenant SaaS architecture')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Follow on LinkedIn/ })).toHaveAttribute(
      'href',
      'https://www.linkedin.com/in/carlos-eduardo-2a29b4285/',
    )
  })

  it('translates the page to pt-BR', async () => {
    const user = userEvent.setup()
    renderApp('/articles')
    await user.click(screen.getByRole('button', { name: 'Ver em português' }))
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Notas sobre system design e construção de software.')
    expect(screen.getByText('Em breve')).toBeInTheDocument()
  })

  it('redirects an unknown article slug back to the list', () => {
    renderApp('/articles/does-not-exist')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Notes on system design')
  })
})
