import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderApp } from '../test/renderApp'

describe('Experience page', () => {
  it('renders the intro, CV link and the three jobs in order', () => {
    renderApp('/experience')

    expect(
      screen.getByRole('heading', { level: 1, name: 'From internship to front-end leadership.' }),
    ).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Download full CV' })).toHaveAttribute('download')

    const companies = screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent)
    expect(companies.slice(0, 3)).toEqual(['ALED', 'Neo Code Solutions', 'Software Development Core'])

    const timeline = screen.getByRole('heading', { name: 'ALED' }).closest('ol')!
    const jobs = within(timeline)
      .getAllByRole('listitem')
      .filter((li) => li.parentElement === timeline)
    expect(jobs).toHaveLength(3)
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
  })
})
