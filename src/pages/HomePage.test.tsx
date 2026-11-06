import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderApp } from '../test/renderApp'

describe('HomePage', () => {
  it('renders the hero, sections and selected work in English', () => {
    renderApp('/')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'I build scalable software and AI agents, end to end.',
    )
    expect(screen.getByRole('img', { name: '[Photo of Carlos Eduardo]' })).toBeInTheDocument()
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

  it('renders the CTA with placeholder contacts', () => {
    renderApp('/')
    const cta = screen.getByRole('region', { name: '(04) Have a project in mind?' })
    expect(within(cta).getByRole('link', { name: "Let's talk" })).toHaveAttribute('href', '/contact')
    expect(within(cta).getByRole('link', { name: '[your@email.com]' })).toHaveAttribute('href', '#')
  })

  it('switches to pt-BR copy', async () => {
    const user = userEvent.setup()
    renderApp('/')
    await user.click(screen.getByRole('button', { name: 'Ver em português' }))
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Construo software escalável e agentes de IA, de ponta a ponta.',
    )
    expect(screen.getByRole('link', { name: 'Ver todos os projetos (03)' })).toBeInTheDocument()
    expect(screen.getByText('Gestão · React, .NET')).toBeInTheDocument()
    expect(document.title).toBe('Carlos Eduardo — Desenvolvedor Full Stack')
  })
})
