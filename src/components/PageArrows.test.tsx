/// <reference types="node" />
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MockIntersectionObserver, mockIntersectionObserver } from '../test/intersectionObserver'
import { renderApp } from '../test/renderApp'

mockIntersectionObserver()

const prevLink = () => screen.queryByRole('link', { name: /^Previous page/ })
const nextLink = () => screen.queryByRole('link', { name: /^Next page/ })

describe('PageArrows', () => {
  it('is visible from page load (no scroll needed, not inert)', () => {
    const { container } = renderApp('/skills')
    const wrapper = container.querySelector('.parrows') as HTMLElement
    expect(wrapper).not.toHaveAttribute('inert')
    expect(wrapper).not.toHaveAttribute('aria-hidden')
    expect(prevLink()).toBeInTheDocument()
    expect(nextLink()).toBeInTheDocument()
  })

  it('stays visible at the footer (nothing observes the footer any more)', () => {
    const { container } = renderApp('/skills')
    const footer = container.querySelector('footer.site-footer') as Element
    expect(MockIntersectionObserver.instances.some((io) => io.targets.includes(footer))).toBe(false)
    expect(container.querySelector('[data-sentinel="fold"]')).toBeNull()
    expect(nextLink()).toBeInTheDocument()
  })

  it('shows only "next" (Experience) on Home', () => {
    renderApp('/')
    expect(prevLink()).not.toBeInTheDocument()
    expect(nextLink()).toHaveAccessibleName('Next page: Experience')
    expect(nextLink()).toHaveAttribute('href', '/experience')
  })

  it('shows prev=Home and next=Skills on Experience', () => {
    renderApp('/experience')
    expect(prevLink()).toHaveAccessibleName('Previous page: Home')
    expect(prevLink()).toHaveAttribute('href', '/')
    expect(nextLink()).toHaveAccessibleName('Next page: Skills')
    expect(nextLink()).toHaveAttribute('href', '/skills')
  })

  it('shows prev=Experience and next=Projects on Skills', () => {
    renderApp('/skills')
    expect(prevLink()).toHaveAttribute('href', '/experience')
    expect(nextLink()).toHaveAttribute('href', '/projects')
  })

  it('shows only "prev" (Articles) on Contact', () => {
    const { container } = renderApp('/contact')
    expect(prevLink()).toHaveAccessibleName('Previous page: Articles')
    expect(nextLink()).not.toBeInTheDocument()
    expect(container.querySelectorAll('.parrow')).toHaveLength(1)
  })

  it('carries the target name as a tooltip label inside each button', () => {
    renderApp('/skills')
    expect(prevLink()?.querySelector('.parrow__name')).toHaveTextContent('Experience')
    expect(nextLink()?.querySelector('.parrow__name')).toHaveTextContent('Projects')
  })

  it('navigates with the next arrow', async () => {
    const user = userEvent.setup()
    renderApp('/skills')
    await user.click(nextLink() as HTMLElement)
    expect(screen.getByRole('navigation', { name: 'Main' }).querySelector('[aria-current="page"]')).toHaveTextContent('Projects')
    expect(prevLink()).toHaveAccessibleName('Previous page: Skills')
    expect(window.scrollTo).toHaveBeenCalled()
  })

  it('localizes the aria-labels and tooltip', async () => {
    const user = userEvent.setup()
    renderApp('/skills')
    await user.click(screen.getByRole('button', { name: 'Ver em português' }))
    expect(screen.getByRole('link', { name: 'Página anterior: Experiência' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Próxima página: Projetos' }).querySelector('.parrow__name')).toHaveTextContent('Projetos')
  })
})

// jsdom applies no CSS: guard the side position and the hover/focus tooltip rule.
describe('PageArrows.css', () => {
  const css = readFileSync(resolve(process.cwd(), 'src/components/PageArrows.css'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '')
  const rule = (selector: string) =>
    [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)].find(([, sel]) => sel.replace(/\s+/g, ' ').trim() === selector)?.[2] ?? ''

  it('centres the buttons vertically on the edges', () => {
    expect(rule('.parrow')).toMatch(/top:\s*50%/)
    expect(rule('.parrow')).toMatch(/translateY\(-50%\)/)
    expect(rule('.parrow--prev')).toMatch(/left:\s*24px/)
    expect(rule('.parrow--next')).toMatch(/right:\s*24px/)
  })

  it('keeps the button round when focused (overrides the global focus radius)', () => {
    expect(rule('.pf a.parrow:focus-visible')).toMatch(/border-radius:\s*50%/)
  })

  it('reveals the tooltip label on hover and focus', () => {
    expect(rule('.parrow:hover .parrow__name, .parrow:focus-visible .parrow__name')).toMatch(/opacity:\s*1/)
  })
})
