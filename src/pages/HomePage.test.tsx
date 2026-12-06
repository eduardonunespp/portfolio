/// <reference types="node" />
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderApp } from '../test/renderApp'

describe('HomePage', () => {
  it('renders the hero, sections and selected work in English', () => {
    renderApp('/')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Full-stack software, from idea to production.',
    )
    expect(screen.getByRole('link', { name: 'View all projects (03)' })).toHaveAttribute('href', '/projects')
    expect(screen.getByRole('link', { name: 'Explore AI skills' })).toHaveAttribute('href', '/skills#ai')
    expect(screen.getByRole('link', { name: 'Full experience' })).toHaveAttribute('href', '/experience')

    const works = within(screen.getByRole('region', { name: /Selected work/ })).getAllByRole('listitem')
    expect(works).toHaveLength(3)
    expect(works[0]).toHaveTextContent('CRMundi')
    expect(works[0]).toHaveClass('home-works__item--wide')
    expect(works[1]).not.toHaveClass('home-works__item--wide')
    expect(within(works[0]).getByRole('img', { name: 'CRMundi ChatMundi inbox (phone numbers blurred)' })).toBeInTheDocument()
    expect(works[1]).toHaveTextContent('SysLed')
    expect(works[1]).toHaveTextContent('ERP · React, Java')
    expect(works[2]).toHaveTextContent('SysRa')
    expect(within(works[1]).getByRole('img', { name: 'SysLed sign-in screen' })).toHaveAttribute(
      'srcset',
      expect.stringMatching(/1200w, .+ 2400w$/),
    )
  })

  it('renders the CTA with the real contacts', () => {
    renderApp('/')
    const cta = screen.getByRole('region', { name: '(04) Have a project in mind?' })
    expect(within(cta).getByRole('link', { name: "Let's talk" })).toHaveAttribute('href', '/contact')
    expect(within(cta).getByRole('link', { name: 'eduardodevssh@gmail.com' })).toHaveAttribute('href', 'mailto:eduardodevssh@gmail.com')
    const numbers = within(cta).getAllByRole('link', { name: '+55 (85) 99613-2791' }).map((a) => a.getAttribute('href'))
    expect(numbers).toContain('tel:+5585996132791')
  })

  it('shows 4+ years of experience and no CV link', () => {
    renderApp('/')
    const highlights = screen.getByRole('region', { name: 'Highlights' })
    expect(within(highlights).getByText('4+ years on high-impact projects')).toBeInTheDocument()
    expect(within(highlights).queryByRole('link', { name: /CV/ })).not.toBeInTheDocument()
    expect(within(highlights).getAllByRole('link').map((a) => a.textContent)).toEqual(['GitHub', 'LinkedIn'])
    expect(screen.getByText(/with over 4 years of experience/)).toBeInTheDocument()
  })

  it('shows the pt-BR experience copy (4+ years)', async () => {
    const user = userEvent.setup()
    renderApp('/')
    await user.click(screen.getAllByRole('button', { name: 'Ver em português' })[0])
    expect(screen.getByText('Mais de 4 anos em projetos de alto impacto')).toBeInTheDocument()
    expect(screen.getByText(/com mais de 4 anos de experiência/)).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: 'Baixar CV' })).not.toBeInTheDocument()
  })

  it('shows decorative tech logos under the Front-end, Back-end, AI agents and Cloud highlights', () => {
    renderApp('/')
    const highlights = screen.getByRole('region', { name: 'Highlights' })
    const groups = Array.from(highlights.querySelectorAll('.home-highlights__icons'))
    expect(groups).toHaveLength(4)
    expect(groups.map((g) => g.querySelectorAll('svg').length)).toEqual([3, 3, 2, 3])
    for (const g of groups) expect(g).toHaveAttribute('aria-hidden', 'true')
  })

  // Hero photo is switched off for now (SHOW_HERO_PHOTO in HomePage.tsx).
  it('shows the hero without the portrait for now', () => {
    renderApp('/')
    const hero = screen.getByRole('region', { name: /Full-stack software/ })
    expect(hero).toHaveClass('home-hero--no-photo')
    expect(hero.querySelector('img')).toBeNull()
    expect(hero.querySelector('.home-hero__glow')).toBeNull()
  })

  it.skip('renders the portrait as the hero image (LCP: eager, high priority, responsive)', () => {
    const { container } = renderApp('/')
    const hero = screen.getByRole('img', { name: 'Portrait of Carlos Eduardo' })
    expect(hero.tagName).toBe('IMG')
    expect(hero).toHaveClass('home-hero__photo')
    expect(hero.getAttribute('src')).toMatch(/hero\.webp/)
    expect(hero.getAttribute('srcset')).toMatch(/hero-768\.webp 768w/)
    expect(hero.getAttribute('srcset')).toMatch(/hero\.webp 1536w/)
    expect(hero).toHaveAttribute('sizes', '100vw')
    expect(hero).toHaveAttribute('fetchpriority', 'high')
    expect(hero).toHaveAttribute('decoding', 'async')
    expect(hero).not.toHaveAttribute('loading')
    // The design placeholder is gone.
    expect(screen.queryByText(/\[Your photo/)).not.toBeInTheDocument()
    expect(container.querySelector('.home-hero__photo--placeholder')).toBeNull()
  })

  it.skip('layers a decorative glow between the background and the portrait', () => {
    const { container } = renderApp('/')
    const hero = container.querySelector('.home-hero') as HTMLElement
    const frame = hero.querySelector('.home-hero__frame') as HTMLElement
    expect(frame).toHaveAttribute('aria-hidden', 'true')
    expect(frame.querySelector('.home-hero__glow')).not.toBeNull()
    // z-order by DOM order: glow → img → shade → text
    const order = [...hero.children].map((el) => el.className)
    expect(order.indexOf('home-hero__frame')).toBeLessThan(order.indexOf('home-hero__photo'))
    expect(order.indexOf('home-hero__photo')).toBeLessThan(order.indexOf('home-hero__shade'))
  })

  it.skip('localizes the portrait alt text', async () => {
    const user = userEvent.setup()
    renderApp('/')
    await user.click(screen.getAllByRole('button', { name: 'Ver em português' })[0])
    expect(screen.getByRole('img', { name: 'Retrato de Carlos Eduardo' })).toHaveClass('home-hero__photo')
  })

  it('switches to pt-BR copy', async () => {
    const user = userEvent.setup()
    renderApp('/')
    await user.click(screen.getByRole('button', { name: 'Ver em português' }))
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Software full stack, da ideia à produção.',
    )
    expect(screen.getByRole('link', { name: 'Ver todos os projetos (03)' })).toBeInTheDocument()
    expect(screen.getByText('Gestão · React, .NET')).toBeInTheDocument()
    expect(document.title).toBe('Carlos Eduardo — Desenvolvedor Full Stack')
  })
})

// jsdom applies no CSS: guard the pt-only title size that keeps the longer pt-BR h1 at 3 lines (≥ 4.5:1).
describe('HomePage.css', () => {
  it('scales the pt-BR hero title down (6vw / 92px) without touching EN', () => {
    const css = readFileSync(resolve(process.cwd(), 'src/pages/HomePage.css'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '')
    const rule = (sel: string) => [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)].find(([, s]) => s.trim() === sel)?.[2] ?? ''
    expect(rule('.home-hero__title:lang(pt)')).toMatch(/font-size:\s*clamp\(2\.875rem,\s*6vw,\s*5\.75rem\)/)
    expect(rule('.home-hero__title')).toMatch(/font-size:\s*clamp\(2\.875rem,\s*7vw,\s*6\.75rem\)/)
  })
})
