import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { site } from '../config/site'
import { renderApp } from '../test/renderApp'

describe('Contact page', () => {
  it('renders the intro, form fields and direct channels from site config', () => {
    renderApp('/contact')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent("Have a project in mind? Let's talk.")
    expect(screen.getByLabelText("01 — What's your name?")).toHaveAttribute('name', 'nome')
    expect(screen.getByLabelText("02 — What's your email?")).toHaveAttribute('type', 'email')
    expect(screen.getByLabelText('03 — Tell me about the project')).toBeRequired()

    const aside = screen.getByRole('complementary', { name: 'Or reach out directly' })
    const links = within(aside).getAllByRole('link')
    expect(links.map((l) => l.textContent)).toEqual([
      `Email${site.email}`,
      `WhatsApp${site.whatsapp.display}`,
      `LinkedIn${site.linkedin.display}`,
      `GitHub${site.github.display}`,
    ])
    expect(document.querySelector('.pf')).toHaveAttribute('data-theme', 'dark')
    expect(screen.queryByRole('link', { name: /Let's talk/ })).not.toBeInTheDocument()
  })

  it('translates the page to pt-BR', async () => {
    const user = userEvent.setup()
    renderApp('/contact')
    await user.click(screen.getByRole('button', { name: 'Ver em português' }))
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Tem um projeto em mente? Vamos conversar.')
    expect(screen.getByRole('button', { name: 'Enviar mensagem' })).toBeInTheDocument()
    expect(screen.getByRole('complementary', { name: 'Ou fale comigo diretamente' })).toBeInTheDocument()
    expect(document.title).toBe('Contato — Carlos Eduardo')
  })
})

describe('Contact page delivery', () => {
  afterEach(() => vi.unstubAllGlobals())

  it('sends to FormSubmit by default (fetch mocked, nothing leaves the test)', async () => {
    const fetchMock = vi.fn(async (_url: string, _init?: RequestInit) => new Response('{"success":"true"}', { status: 200 }))
    vi.stubGlobal('fetch', fetchMock)
    const user = userEvent.setup()
    renderApp('/contact')
    await user.type(screen.getByLabelText("01 — What's your name?"), 'Ana')
    await user.type(screen.getByLabelText("02 — What's your email?"), 'a@b.co')
    await user.type(screen.getByLabelText('03 — Tell me about the project'), 'Hi')
    await user.click(screen.getByRole('button', { name: 'Send message' }))
    expect(await screen.findByText(/Your message was sent/)).toBeInTheDocument()
    expect(fetchMock.mock.calls[0][0]).toBe('https://formsubmit.co/ajax/eduardodevssh@gmail.com')
  })
})
