/// <reference types="node" />
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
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
    const links = within(rail())
      .getAllByRole('link')
      .filter((a) => !a.hasAttribute('aria-label')) // page ticks (arrows carry an aria-label)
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

  it('links the previous and next pages around a middle page', () => {
    renderApp('/skills')
    setHeaderInView(false)
    expect(within(rail()).getByRole('link', { name: 'Previous page: Experience' })).toHaveAttribute('href', '/experience')
    expect(within(rail()).getByRole('link', { name: 'Next page: Projects' })).toHaveAttribute('href', '/projects')
  })

  it('disables "previous" on Home (no wrap-around)', () => {
    const { container } = renderApp('/')
    setHeaderInView(false)
    expect(within(rail()).queryByRole('link', { name: /^Previous page/ })).not.toBeInTheDocument()
    const disabled = container.querySelector('.fnav-rail__arrow--up.is-disabled')
    expect(disabled?.tagName).toBe('SPAN')
    expect(disabled).toHaveAttribute('aria-hidden', 'true')
    expect(within(rail()).getByRole('link', { name: 'Next page: Experience' })).toHaveAttribute('href', '/experience')
  })

  it('disables "next" on Contact (no wrap-around)', () => {
    const { container } = renderApp('/contact')
    setHeaderInView(false)
    expect(within(rail()).getByRole('link', { name: 'Previous page: Projects' })).toHaveAttribute('href', '/projects')
    expect(within(rail()).queryByRole('link', { name: /^Next page/ })).not.toBeInTheDocument()
    expect(container.querySelector('.fnav-rail__arrow--down.is-disabled')).toHaveAttribute('aria-hidden', 'true')
  })

  it('navigates with the next arrow', async () => {
    const user = userEvent.setup()
    renderApp('/skills')
    setHeaderInView(false)
    await user.click(within(rail()).getByRole('link', { name: 'Next page: Projects' }))
    expect(within(rail()).getByRole('link', { name: 'Projects' })).toHaveAttribute('aria-current', 'page')
    expect(window.scrollTo).toHaveBeenCalled()
    expect(within(rail()).getByRole('link', { name: 'Previous page: Skills' })).toBeInTheDocument()
  })

  it('localizes the arrow labels', async () => {
    const user = userEvent.setup()
    renderApp('/skills')
    setHeaderInView(false)
    await user.click(within(rail()).getByRole('button', { name: 'Ver em português' }))
    const nav = screen.getByRole('navigation', { name: 'Navegação rápida' })
    expect(within(nav).getByRole('link', { name: 'Página anterior: Experiência' })).toBeInTheDocument()
    expect(within(nav).getByRole('link', { name: 'Próxima página: Projetos' })).toBeInTheDocument()
  })

  it('shows previous/next in the mobile panel and navigates from it', async () => {
    const user = userEvent.setup()
    renderApp('/')
    setHeaderInView(false)
    await user.click(screen.getByRole('button', { name: 'Open menu' }))
    const dialog = screen.getByRole('dialog')
    expect(within(dialog).queryByRole('link', { name: /^Previous page/ })).not.toBeInTheDocument()
    expect(dialog.querySelector('.fnav-panel__step--prev.is-disabled')).toHaveAttribute('aria-hidden', 'true')
    const next = within(dialog).getByRole('link', { name: 'Next page: Experience' })
    expect(next).toHaveTextContent('Experience →')
    await user.click(next)
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(within(rail()).getByRole('link', { name: 'Experience' })).toHaveAttribute('aria-current', 'page')
  })

  it('renders the active page label inside its link (always visible when collapsed)', () => {
    const { container } = renderApp('/skills')
    setHeaderInView(false)
    const active = within(rail()).getByRole('link', { name: 'Skills' })
    expect(active).toHaveAttribute('aria-current', 'page')
    expect(active.querySelector('.fnav-rail__label')).toHaveTextContent('Skills')
    expect(container.querySelectorAll('.fnav-rail [aria-current="page"]')).toHaveLength(1)
  })
})

// jsdom does not apply CSS (Vitest runs with `css: false`), so guard the collapsed-state rules directly.
describe('FloatingNav.css', () => {
  const css = readFileSync(resolve(process.cwd(), 'src/components/FloatingNav.css'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '')
  const rule = (selector: string) => {
    const match = [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)].find(([, sel]) => sel.trim() === selector)
    return match?.[2] ?? ''
  }

  it('keeps the active label visible outside hover/focus', () => {
    const body = rule(".fnav-rail__link[aria-current='page'] .fnav-rail__label")
    expect(body).toMatch(/opacity:\s*1/)
    expect(body).toMatch(/clip-path:\s*none/)
    expect(body).toMatch(/text-transform:\s*uppercase/)
  })

  it('uses 2px ticks at .75 opacity, 32px when active', () => {
    expect(rule('.fnav-rail__tick')).toMatch(/height:\s*2px/)
    expect(rule('.fnav-rail__tick')).toMatch(/opacity:\s*0?\.75/)
    expect(rule(".fnav-rail__link[aria-current='page'] .fnav-rail__tick")).toMatch(/width:\s*32px/)
  })
})
