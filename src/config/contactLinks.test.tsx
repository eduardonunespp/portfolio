import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderApp } from '../test/renderApp'
import { site, whatsappHref } from './site'

const WA_EN = 'https://wa.me/5585996132791?text=Hi%20Carlos%2C%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20talk.'
const WA_PT =
  'https://wa.me/5585996132791?text=Ol%C3%A1%20Carlos%2C%20vi%20seu%20portf%C3%B3lio%20e%20gostaria%20de%20conversar.'

describe('whatsappHref', () => {
  it('builds a direct wa.me link with the localised greeting', () => {
    expect(whatsappHref('en')).toBe(WA_EN)
    expect(whatsappHref('pt')).toBe(WA_PT)
    expect(decodeURIComponent(new URL(whatsappHref('pt')).searchParams.get('text') ?? '')).toBe(
      'Olá Carlos, vi seu portfólio e gostaria de conversar.',
    )
  })
})

describe('real contact details', () => {
  it('config holds the real values', () => {
    expect(site.email).toBe('eduardodevssh@gmail.com')
    expect(site.phone).toEqual({ display: '+55 (85) 99613-2791', href: 'tel:+5585996132791' })
    expect(site.github.href).toBe('https://github.com/eduardonunespp')
    expect(site.linkedin.href).toBe('https://www.linkedin.com/in/carlos-eduardo-2a29b4285/')
    expect(site.cvUrl).toBe('#')
  })

  it('Home CTA lists Email, Phone and WhatsApp with the right hrefs', () => {
    renderApp('/')
    const cta = screen.getByRole('region', { name: /Have a project in mind\?/ })
    expect(within(cta).getByRole('link', { name: 'eduardodevssh@gmail.com' })).toHaveAttribute('href', 'mailto:eduardodevssh@gmail.com')
    const [phone, whatsapp] = within(cta).getAllByRole('link', { name: '+55 (85) 99613-2791' })
    expect(phone).toHaveAttribute('href', 'tel:+5585996132791')
    expect(phone).not.toHaveAttribute('target')
    expect(whatsapp).toHaveAttribute('href', WA_EN)
    expect(whatsapp).toHaveAttribute('target', '_blank')
    expect(whatsapp).toHaveAttribute('rel', 'noopener noreferrer')
    expect(within(cta).getByText('WhatsApp')).toBeInTheDocument()
  })

  it('Home highlights link GitHub and LinkedIn in a new tab', () => {
    renderApp('/')
    const highlights = screen.getByRole('region', { name: 'Highlights' })
    expect(within(highlights).getByRole('link', { name: 'GitHub' })).toHaveAttribute('href', 'https://github.com/eduardonunespp')
    expect(within(highlights).getByRole('link', { name: 'LinkedIn' })).toHaveAttribute(
      'href',
      'https://www.linkedin.com/in/carlos-eduardo-2a29b4285/',
    )
    expect(within(highlights).getByRole('link', { name: 'GitHub' })).toHaveAttribute('target', '_blank')
  })

  it('Contact page channels use the real hrefs (WhatsApp localised)', async () => {
    const user = userEvent.setup()
    renderApp('/contact')
    const channels = screen.getByRole('complementary')
    const link = (name: RegExp) => within(channels).getByRole('link', { name })
    expect(link(/^Email/)).toHaveAttribute('href', 'mailto:eduardodevssh@gmail.com')
    expect(link(/^WhatsApp/)).toHaveAttribute('href', WA_EN)
    expect(link(/^WhatsApp/)).toHaveAttribute('target', '_blank')
    expect(link(/^LinkedIn/)).toHaveAttribute('href', 'https://www.linkedin.com/in/carlos-eduardo-2a29b4285/')
    expect(link(/^GitHub/)).toHaveAttribute('href', 'https://github.com/eduardonunespp')

    await user.click(screen.getByRole('button', { name: 'Ver em português' }))
    expect(within(screen.getByRole('complementary')).getByRole('link', { name: /^WhatsApp/ })).toHaveAttribute('href', WA_PT)
  })

  it('footer Social links are real and open in a new tab', async () => {
    const user = userEvent.setup()
    const { container } = renderApp('/')
    const footer = container.querySelector('footer') as HTMLElement
    expect(within(footer).getByRole('link', { name: 'GitHub' })).toHaveAttribute('href', 'https://github.com/eduardonunespp')
    expect(within(footer).getByRole('link', { name: 'LinkedIn' })).toHaveAttribute(
      'href',
      'https://www.linkedin.com/in/carlos-eduardo-2a29b4285/',
    )
    const wa = within(footer).getByRole('link', { name: 'WhatsApp' })
    expect(wa).toHaveAttribute('href', WA_EN)
    expect(wa).toHaveAttribute('target', '_blank')

    await user.click(screen.getAllByRole('button', { name: 'Ver em português' })[0])
    expect(within(footer).getByRole('link', { name: 'WhatsApp' })).toHaveAttribute('href', WA_PT)
  })
})
