import { act, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderApp } from '../test/renderApp'

/** Minimal controllable IntersectionObserver. */
class MockIntersectionObserver {
  static instances: MockIntersectionObserver[] = []
  targets: Element[] = []
  callback: IntersectionObserverCallback
  constructor(callback: IntersectionObserverCallback) {
    this.callback = callback
    MockIntersectionObserver.instances.push(this)
  }
  observe(el: Element) {
    this.targets.push(el)
  }
  unobserve() {}
  disconnect() {
    this.targets = []
  }
  takeRecords() {
    return []
  }
}

function setHeaderInView(isIntersecting: boolean) {
  act(() => {
    for (const io of MockIntersectionObserver.instances) {
      for (const target of io.targets) {
        io.callback([{ isIntersecting, target } as IntersectionObserverEntry], io as unknown as IntersectionObserver)
      }
    }
  })
}

const wrapper = (container: HTMLElement) => container.querySelector('.fnav') as HTMLElement
const rail = () => screen.getByRole('navigation', { name: 'Quick navigation' })

beforeEach(() => {
  MockIntersectionObserver.instances = []
  vi.stubGlobal('IntersectionObserver', MockIntersectionObserver)
})
afterEach(() => {
  vi.unstubAllGlobals()
})

describe('FloatingNav', () => {
  it('observes the site header and starts hidden + inert', () => {
    const { container } = renderApp('/projects')
    expect(MockIntersectionObserver.instances[0].targets[0]).toBe(container.querySelector('header.site-header'))
    expect(wrapper(container)).toHaveAttribute('inert')
    expect(wrapper(container)).toHaveAttribute('aria-hidden', 'true')
    expect(screen.queryByRole('navigation', { name: 'Quick navigation' })).not.toBeInTheDocument()
  })

  it('shows once the header leaves the viewport and hides when it returns', () => {
    const { container } = renderApp('/projects')
    setHeaderInView(false)
    expect(wrapper(container)).not.toHaveAttribute('inert')
    expect(wrapper(container)).toHaveAttribute('data-visible', 'true')
    expect(rail()).toBeInTheDocument()

    setHeaderInView(true)
    expect(wrapper(container)).toHaveAttribute('inert')
    expect(screen.queryByRole('navigation', { name: 'Quick navigation' })).not.toBeInTheDocument()
  })

  it('links every route and marks the active one with aria-current', () => {
    renderApp('/projects')
    setHeaderInView(false)
    const links = within(rail()).getAllByRole('link')
    expect(links.map((a) => a.textContent)).toEqual(['Home', 'Experience', 'Skills', 'Projects', 'Contact'])
    expect(within(rail()).getByRole('link', { name: 'Projects' })).toHaveAttribute('aria-current', 'page')
    expect(within(rail()).getByRole('link', { name: 'Home' })).not.toHaveAttribute('aria-current')
  })

  it('opens the mobile panel, closes with the button and Esc, and returns focus', async () => {
    const user = userEvent.setup()
    renderApp('/skills')
    setHeaderInView(false)

    const fab = screen.getByRole('button', { name: 'Open menu' })
    expect(fab).toHaveAttribute('aria-expanded', 'false')
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()

    await user.click(fab)
    const dialog = screen.getByRole('dialog', { name: 'Quick navigation' })
    expect(fab).toHaveAttribute('aria-expanded', 'true')
    expect(fab).toHaveAttribute('aria-controls', dialog.id)
    expect(within(dialog).getByRole('button', { name: 'Close menu' })).toHaveFocus()
    expect(within(dialog).getByRole('link', { name: 'Skills' })).toHaveAttribute('aria-current', 'page')
    expect(document.body.style.overflow).toBe('hidden')

    await user.keyboard('{Escape}')
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(fab).toHaveFocus()
    expect(document.body.style.overflow).toBe('')

    await user.click(fab)
    await user.click(screen.getByRole('button', { name: 'Close menu' }))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(fab).toHaveFocus()
  })

  it('closes the panel on route change and on backdrop click', async () => {
    const user = userEvent.setup()
    const { container } = renderApp('/skills')
    setHeaderInView(false)

    await user.click(screen.getByRole('button', { name: 'Open menu' }))
    await user.click(within(screen.getByRole('dialog')).getByRole('link', { name: 'Contact' }))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()

    setHeaderInView(false)
    await user.click(screen.getByRole('button', { name: 'Open menu' }))
    await user.click(container.querySelector('.fnav-backdrop') as HTMLElement)
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('switches language from the rail toggle', async () => {
    const user = userEvent.setup()
    renderApp('/')
    setHeaderInView(false)
    await user.click(within(rail()).getByRole('button', { name: 'Ver em português' }))
    const nav = screen.getByRole('navigation', { name: 'Navegação rápida' })
    expect(within(nav).getByRole('link', { name: 'Início' })).toHaveAttribute('aria-current', 'page')
    expect(document.documentElement.lang).toBe('pt-BR')
    expect(screen.getByRole('button', { name: 'Abrir menu' })).toBeInTheDocument()
  })
})
