import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { setFooterInView, setHeaderInView, mockIntersectionObserver } from '../test/intersectionObserver'
import { renderApp } from '../test/renderApp'

mockIntersectionObserver()

const arrows = (container: HTMLElement) => container.querySelector('.parrows') as HTMLElement
const prevLink = () => screen.queryByRole('link', { name: /^Previous page/ })
const nextLink = () => screen.queryByRole('link', { name: /^Next page/ })

describe('PageArrows', () => {
  it('is hidden and inert until the header leaves the viewport', () => {
    const { container } = renderApp('/skills')
    expect(arrows(container)).toHaveAttribute('inert')
    expect(arrows(container)).toHaveAttribute('aria-hidden', 'true')
    expect(nextLink()).not.toBeInTheDocument()

    setHeaderInView(false)
    expect(arrows(container)).not.toHaveAttribute('inert')
    expect(arrows(container)).toHaveAttribute('data-visible', 'true')
    expect(nextLink()).toBeInTheDocument()
  })

  it('shows BOTH the floating rail and the arrows once the header leaves view', () => {
    const { container } = renderApp('/skills')
    setHeaderInView(false)
    const rail = container.querySelector('.fnav') as HTMLElement
    expect(rail).toHaveAttribute('data-visible', 'true')
    expect(rail).not.toHaveAttribute('inert')
    expect(arrows(container)).toHaveAttribute('data-visible', 'true')
    expect(screen.getByRole('navigation', { name: 'Quick navigation' })).toBeInTheDocument()
    expect(nextLink()).toBeInTheDocument()

    // The footer only hides the arrows, never the rail.
    setFooterInView(true)
    expect(rail).toHaveAttribute('data-visible', 'true')
    expect(arrows(container)).toHaveAttribute('data-visible', 'false')
  })

  it('hides again while the footer is in view', () => {
    const { container } = renderApp('/skills')
    setHeaderInView(false)
    setFooterInView(true)
    expect(arrows(container)).toHaveAttribute('inert')
    expect(arrows(container)).toHaveAttribute('data-visible', 'false')
    expect(prevLink()).not.toBeInTheDocument()

    setFooterInView(false)
    expect(prevLink()).toBeInTheDocument()
  })

  it('shows only "next" (Experience) on Home', () => {
    renderApp('/')
    setHeaderInView(false)
    expect(prevLink()).not.toBeInTheDocument()
    expect(nextLink()).toHaveAccessibleName('Next page: Experience')
    expect(nextLink()).toHaveAttribute('href', '/experience')
    expect(nextLink()).toHaveTextContent('Experience')
  })

  it('shows prev=Experience and next=Projects on Skills', () => {
    renderApp('/skills')
    setHeaderInView(false)
    expect(prevLink()).toHaveAccessibleName('Previous page: Experience')
    expect(prevLink()).toHaveAttribute('href', '/experience')
    expect(nextLink()).toHaveAccessibleName('Next page: Projects')
    expect(nextLink()).toHaveAttribute('href', '/projects')
  })

  it('shows only "prev" (Projects) on Contact', () => {
    const { container } = renderApp('/contact')
    setHeaderInView(false)
    expect(prevLink()).toHaveAccessibleName('Previous page: Projects')
    expect(prevLink()).toHaveAttribute('href', '/projects')
    expect(nextLink()).not.toBeInTheDocument()
    expect(container.querySelectorAll('.parrow')).toHaveLength(1)
  })

  it('navigates with the next arrow', async () => {
    const user = userEvent.setup()
    renderApp('/skills')
    setHeaderInView(false)
    await user.click(nextLink() as HTMLElement)
    expect(screen.getByRole('navigation', { name: 'Main' }).querySelector('[aria-current="page"]')).toHaveTextContent(
      'Projects',
    )
    expect(prevLink()).toHaveAccessibleName('Previous page: Skills')
    expect(window.scrollTo).toHaveBeenCalled()
  })

  it('localizes the aria-labels', async () => {
    const user = userEvent.setup()
    renderApp('/skills')
    setHeaderInView(false)
    await user.click(screen.getAllByRole('button', { name: 'Ver em português' })[0])
    expect(screen.getByRole('link', { name: 'Página anterior: Experiência' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Próxima página: Projetos' })).toBeInTheDocument()
  })
})
