import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderApp } from '../test/renderApp'

describe('Experience page', () => {
  it('renders the intro, CV link and the four jobs in order, newest first', () => {
    renderApp('/experience')

    expect(
      screen.getByRole('heading', { level: 1, name: 'From internship to front-end leadership.' }),
    ).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Download full CV' })).toHaveAttribute('download')

    const companies = screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent)
    expect(companies.slice(0, 4)).toEqual(['MetaMundi', 'ALED', 'Neo Code Solutions', 'Software Development Core'])

    const timeline = screen.getByRole('heading', { name: 'ALED' }).closest('ol')!
    const jobs = within(timeline)
      .getAllByRole('listitem')
      .filter((li) => li.parentElement === timeline)
    expect(jobs).toHaveLength(4)
  })

  it('shows MetaMundi with visible placeholders and no machine-readable date for unknown parts', () => {
    renderApp('/experience')
    const metamundi = screen.getByRole('heading', { name: 'MetaMundi' }).closest('li')!
    const period = metamundi.querySelector('.experience-item__period')!
    expect(period).toHaveTextContent(/^\[MM\.YYYY\] — Present$/)
    expect(period.querySelector('time')).toBeNull()
    expect(within(metamundi).getByText('[Role] · [Contract type]')).toBeInTheDocument()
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
      screen.getByRole('heading', { level: 1, name: 'Do estágio à liderança de front-end.' }),
    ).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Núcleo de Desenvolvimento de Software' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Baixar currículo completo' })).toBeInTheDocument()

    const metamundi = screen.getByRole('heading', { name: 'MetaMundi' }).closest('li')!
    expect(metamundi.querySelector('.experience-item__period')).toHaveTextContent(/^\[MM\.YYYY\] — Atual$/)
    expect(within(metamundi).getByText('[Cargo] · [Tipo de contrato]')).toBeInTheDocument()
    expect(within(metamundi).getAllByRole('listitem')[0]).toHaveTextContent(/^Desenvolvo o CRMundi/)
  })
})
