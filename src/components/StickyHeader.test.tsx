/// <reference types="node" />
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MockIntersectionObserver, mockIntersectionObserver, scrollPastTop } from '../test/intersectionObserver'
import { renderApp } from '../test/renderApp'

mockIntersectionObserver()

const header = (container: HTMLElement) => container.querySelector('header.site-header') as HTMLElement

describe('Sticky header', () => {
  it('observes the top sentinel and gets data-scrolled once it leaves view', () => {
    const { container } = renderApp('/projects')
    const sentinel = container.querySelector('[data-sentinel="top"]') as Element
    expect(MockIntersectionObserver.instances.some((io) => io.targets.includes(sentinel))).toBe(true)
    expect(header(container)).toHaveAttribute('data-scrolled', 'false')

    scrollPastTop()
    expect(header(container)).toHaveAttribute('data-scrolled', 'true')

    scrollPastTop(false)
    expect(header(container)).toHaveAttribute('data-scrolled', 'false')
  })

  it('Home: overlay at the top, solid (scrolled) once scrolled', () => {
    const { container } = renderApp('/')
    expect(header(container)).toHaveClass('site-header--overlay')
    expect(header(container)).toHaveAttribute('data-scrolled', 'false')
    scrollPastTop()
    expect(header(container)).toHaveAttribute('data-scrolled', 'true')
    // Nav, active marker and PT/EN keep working in both states.
    const nav = screen.getByRole('navigation', { name: 'Main' })
    expect(within(nav).getByRole('link', { name: 'Home' })).toHaveAttribute('aria-current', 'page')
    expect(within(nav).getByRole('button', { name: 'Ver em português' })).toBeInTheDocument()
  })

  it('no longer renders the floating rail', () => {
    const { container } = renderApp('/skills')
    scrollPastTop()
    expect(screen.queryByRole('navigation', { name: 'Quick navigation' })).not.toBeInTheDocument()
    expect(container.querySelector('.fnav, .fnav-rail, .fnav-fab')).toBeNull()
  })
})

describe('Header menu button + panel', () => {
  it('opens the panel, closes with Esc and the close button, and returns focus to the header button', async () => {
    const user = userEvent.setup()
    const { container } = renderApp('/skills')
    const button = within(header(container)).getByRole('button', { name: 'Open menu' })
    expect(button).toHaveAttribute('aria-expanded', 'false')
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()

    await user.click(button)
    const dialog = screen.getByRole('dialog', { name: 'Quick navigation' })
    expect(button).toHaveAttribute('aria-expanded', 'true')
    expect(button).toHaveAttribute('aria-controls', dialog.id)
    expect(within(dialog).getByRole('button', { name: 'Close menu' })).toHaveFocus()
    expect(within(dialog).getByRole('link', { name: 'Skills' })).toHaveAttribute('aria-current', 'page')
    expect(document.body.style.overflow).toBe('hidden')

    await user.keyboard('{Escape}')
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(button).toHaveFocus()
    expect(document.body.style.overflow).toBe('')

    await user.click(button)
    await user.click(screen.getByRole('button', { name: 'Close menu' }))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(button).toHaveFocus()
  })

  it('closes on backdrop click and on route change', async () => {
    const user = userEvent.setup()
    const { container } = renderApp('/skills')
    const button = within(header(container)).getByRole('button', { name: 'Open menu' })

    await user.click(button)
    await user.click(container.querySelector('.menu-backdrop') as HTMLElement)
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()

    await user.click(button)
    await user.click(within(screen.getByRole('dialog')).getByRole('link', { name: 'Contact' }))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(screen.getByRole('navigation', { name: 'Main' }).querySelector('[aria-current="page"]')).toHaveTextContent('Contact')
  })

  it('keeps the prev/next row in the panel', async () => {
    const user = userEvent.setup()
    const { container } = renderApp('/')
    await user.click(within(header(container)).getByRole('button', { name: 'Open menu' }))
    const dialog = screen.getByRole('dialog')
    expect(within(dialog).queryByRole('link', { name: /^Previous page/ })).not.toBeInTheDocument()
    expect(dialog.querySelector('.menu-panel__step--prev.is-disabled')).toHaveAttribute('aria-hidden', 'true')
    const next = within(dialog).getByRole('link', { name: 'Next page: Experience' })
    expect(next).toHaveTextContent('Experience →')
    await user.click(next)
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('switches language from the panel toggle', async () => {
    const user = userEvent.setup()
    const { container } = renderApp('/')
    await user.click(within(header(container)).getByRole('button', { name: 'Open menu' }))
    await user.click(within(screen.getByRole('dialog')).getByRole('button', { name: 'Ver em português' }))
    expect(within(screen.getByRole('dialog', { name: 'Navegação rápida' })).getByRole('link', { name: 'Início' })).toHaveAttribute(
      'aria-current',
      'page',
    )
    expect(document.documentElement.lang).toBe('pt-BR')
  })
})

// jsdom applies no CSS; guard the rules that make the header sticky and keep anchors clear of it.
describe('header CSS', () => {
  const css = readFileSync(resolve(process.cwd(), 'src/styles/global.css'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '')
  const rule = (selector: string) =>
    [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)].find(([, sel]) => sel.trim() === selector)?.[2] ?? ''

  it('is sticky at the top above content', () => {
    expect(rule('.site-header')).toMatch(/position:\s*sticky/)
    expect(rule('.site-header')).toMatch(/top:\s*0/)
    expect(rule('.site-header')).toMatch(/z-index:\s*50/)
  })

  it('compensates the padding shrink so content does not jump', () => {
    expect(rule(".site-header[data-scrolled='true'] .site-header__inner")).toMatch(/padding-top:\s*14px/)
    expect(rule(".site-header[data-scrolled='true']")).toMatch(/margin-bottom:\s*12px/)
  })

  it('reserves scroll padding for anchor jumps and keeps the skip link above the header', () => {
    expect(rule('html')).toMatch(/scroll-padding-top:\s*\d+px/)
    expect(Number(rule('.skip').match(/z-index:\s*(\d+)/)?.[1])).toBeGreaterThan(50)
  })
})
