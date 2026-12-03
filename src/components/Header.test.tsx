import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderApp } from '../test/renderApp'

const pages = [
  { name: 'Home', path: '/' },
  { name: 'Experience', path: '/experience' },
  { name: 'Skills', path: '/skills' },
  { name: 'Projects', path: '/projects' },
  { name: 'Contact', path: '/contact' },
]

describe('Header navigation', () => {
  it('renders a link to every route', () => {
    renderApp('/')
    const nav = screen.getByRole('navigation', { name: 'Main' })
    for (const { name, path } of pages) {
      expect(within(nav).getByRole('link', { name })).toHaveAttribute('href', path)
    }
  })

  it.each(pages)('marks $name as the current page on $path', ({ name, path }) => {
    renderApp(path)
    const nav = screen.getByRole('navigation', { name: 'Main' })
    const current = within(nav)
      .getAllByRole('link')
      .filter((a) => a.getAttribute('aria-current') === 'page')
    expect(current).toHaveLength(1)
    expect(current[0]).toHaveTextContent(name)
  })

  it('navigates between routes and updates the document title', async () => {
    const user = userEvent.setup()
    renderApp('/')
    expect(document.title).toBe('Carlos Eduardo — Full Stack Developer')
    const nav = screen.getByRole('navigation', { name: 'Main' })
    await user.click(within(nav).getByRole('link', { name: 'Skills' }))
    expect(within(nav).getByRole('link', { name: 'Skills' })).toHaveAttribute('aria-current', 'page')
    expect(document.title).toBe('Skills — Carlos Eduardo')
  })

  it('applies the route theme to the page wrapper', () => {
    const { container } = renderApp('/contact')
    expect(container.querySelector('.pf')).toHaveAttribute('data-theme', 'dark')
  })

  it('redirects unknown paths to Home', () => {
    renderApp('/nope')
    const nav = screen.getByRole('navigation', { name: 'Main' })
    expect(within(nav).getByRole('link', { name: 'Home' })).toHaveAttribute('aria-current', 'page')
  })
})
