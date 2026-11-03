import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { mockIntersectionObserver, scrollPastFold, scrollPastTop, setFooterInView } from '../test/intersectionObserver'
import { renderApp } from '../test/renderApp'

mockIntersectionObserver()

const arrows = (container: HTMLElement) => container.querySelector('.parrows') as HTMLElement
const prevLink = () => screen.queryByRole('link', { name: /^Previous page/ })
const nextLink = () => screen.queryByRole('link', { name: /^Next page/ })

describe('PageArrows', () => {
  it('is hidden and inert at the top of the page', () => {
    const { container } = renderApp('/skills')
    expect(arrows(container)).toHaveAttribute('inert')
    expect(arrows(container)).toHaveAttribute('aria-hidden', 'true')
    expect(nextLink()).not.toBeInTheDocument()
  })

  it('stays hidden after a small scroll (only the header sentinel left view)', () => {
    const { container } = renderApp('/skills')
    scrollPastTop()
    expect(arrows(container)).toHaveAttribute('data-visible', 'false')
  })

  it('shows once the page is scrolled past the 100vh sentinel', () => {
    const { container } = renderApp('/skills')
    scrollPastFold()
    expect(arrows(container)).not.toHaveAttribute('inert')
    expect(arrows(container)).toHaveAttribute('data-visible', 'true')
    expect(nextLink()).toBeInTheDocument()

    scrollPastFold(false)
    expect(arrows(container)).toHaveAttribute('data-visible', 'false')
  })

  it('hides again while the footer is in view', () => {
    const { container } = renderApp('/skills')
    scrollPastFold()
    setFooterInView(true)
    expect(arrows(container)).toHaveAttribute('inert')
    expect(prevLink()).not.toBeInTheDocument()

    setFooterInView(false)
    expect(prevLink()).toBeInTheDocument()
  })

  it('shows only "next" (Experience) on Home', () => {
    renderApp('/')
    scrollPastFold()
    expect(prevLink()).not.toBeInTheDocument()
    expect(nextLink()).toHaveAccessibleName('Next page: Experience')
    expect(nextLink()).toHaveAttribute('href', '/experience')
  })

  it('shows prev=Experience and next=Projects on Skills', () => {
    renderApp('/skills')
    scrollPastFold()
    expect(prevLink()).toHaveAccessibleName('Previous page: Experience')
    expect(prevLink()).toHaveAttribute('href', '/experience')
    expect(nextLink()).toHaveAccessibleName('Next page: Projects')
    expect(nextLink()).toHaveAttribute('href', '/projects')
  })

  it('shows only "prev" (Projects) on Contact', () => {
    const { container } = renderApp('/contact')
    scrollPastFold()
    expect(prevLink()).toHaveAccessibleName('Previous page: Projects')
    expect(nextLink()).not.toBeInTheDocument()
    expect(container.querySelectorAll('.parrow')).toHaveLength(1)
  })

  it('navigates with the next arrow', async () => {
    const user = userEvent.setup()
    renderApp('/skills')
    scrollPastFold()
    await user.click(nextLink() as HTMLElement)
    expect(screen.getByRole('navigation', { name: 'Main' }).querySelector('[aria-current="page"]')).toHaveTextContent('Projects')
    expect(prevLink()).toHaveAccessibleName('Previous page: Skills')
    expect(window.scrollTo).toHaveBeenCalled()
  })

  it('localizes the aria-labels', async () => {
    const user = userEvent.setup()
    renderApp('/skills')
    scrollPastFold()
    await user.click(screen.getByRole('button', { name: 'Ver em português' }))
    expect(screen.getByRole('link', { name: 'Página anterior: Experiência' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Próxima página: Projetos' })).toBeInTheDocument()
  })
})
