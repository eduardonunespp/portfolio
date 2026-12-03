import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderApp } from '../test/renderApp'

describe('Experience page', () => {
  it('renders the intro without a CV link and the four jobs in order, newest first', () => {
    renderApp('/experience')

    expect(
      screen.getByRole('heading', { level: 1, name: '4+ years building software end to end.' }),
    ).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: /CV/ })).not.toBeInTheDocument()
    expect(document.querySelector('a[download]')).toBeNull()

    const companies = screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent)
    expect(companies.slice(0, 4)).toEqual(['MetaMundi', 'ALED', 'Neo Code Solutions', 'Software Development Core'])

    const timeline = screen.getByRole('heading', { name: 'ALED' }).closest('ol')!
    const jobs = within(timeline)
      .getAllByRole('listitem')
      .filter((li) => li.parentElement === timeline)
    expect(jobs).toHaveLength(4)
  })

  it('shows MetaMundi as the current role, with a machine-readable start date', () => {
    renderApp('/experience')
    const metamundi = screen.getByRole('heading', { name: 'MetaMundi' }).closest('li')!
    const period = metamundi.querySelector('.experience-item__period')!
    expect(period).toHaveTextContent(/^08\.2025 — Present$/)
    expect(within(metamundi).getByText('08.2025')).toHaveAttribute('datetime', '2025-08')
    expect(period.querySelectorAll('time')).toHaveLength(1)
    expect(within(metamundi).getByText('Mid-level Software Developer')).toBeInTheDocument()
    expect(metamundi).not.toHaveTextContent(/\[|·/)
    const highlights = within(metamundi).getAllByRole('listitem')
    expect(highlights).toHaveLength(4)
    expect(highlights[0]).toHaveTextContent(/^Building CRMundi, a multi-tenant SaaS ERP\/CRM for travel agencies/)
    expect(highlights[1]).toHaveTextContent(/ChatMundi/)
  })

  it('shows the period with machine-readable dates', () => {
    renderApp('/experience')
    const aled = screen.getByRole('heading', { name: 'ALED' }).closest('li')!
    expect(within(aled).getByText('10.2024')).toHaveAttribute('datetime', '2024-10')
    expect(within(aled).getByText('05.2025')).toHaveAttribute('datetime', '2025-05')
    expect(within(aled).getAllByRole('listitem')).toHaveLength(3)
  })

  it('links to the skills page', () => {
    renderApp('/experience')
    expect(screen.getByRole('link', { name: 'Explore my skills' })).toHaveAttribute('href', '/skills')
  })

  it('renders pt-BR copy', async () => {
    const user = userEvent.setup()
    renderApp('/experience')
    await user.click(screen.getByRole('button', { name: 'Ver em português' }))
    expect(
      screen.getByRole('heading', { level: 1, name: '4+ anos construindo software de ponta a ponta.' }),
    ).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Núcleo de Desenvolvimento de Software' })).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: /currículo|CV/i })).not.toBeInTheDocument()

    const metamundi = screen.getByRole('heading', { name: 'MetaMundi' }).closest('li')!
    expect(metamundi.querySelector('.experience-item__period')).toHaveTextContent(/^08\.2025 — Atual$/)
    expect(within(metamundi).getByText('Desenvolvedor de Software Pleno')).toBeInTheDocument()
    expect(within(metamundi).getAllByRole('listitem')[0]).toHaveTextContent(/^Desenvolvo o CRMundi/)
  })
})
