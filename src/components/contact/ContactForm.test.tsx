import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { I18nProvider } from '../../i18n/I18nProvider'
import { ContactForm } from './ContactForm'
import { buildMailto } from './contactRequest'

function setup(props: Partial<Parameters<typeof ContactForm>[0]> = {}) {
  const openUrl = vi.fn()
  const user = userEvent.setup()
  render(
    <I18nProvider>
      <ContactForm recipient="me@example.com" openUrl={openUrl} {...props} />
    </I18nProvider>,
  )
  return { user, openUrl }
}

async function fill(user: ReturnType<typeof userEvent.setup>) {
  await user.type(screen.getByLabelText("01 — What's your name?"), 'Ana Lima')
  await user.type(screen.getByLabelText("02 — What's your email?"), 'ana@acme.com')
  await user.type(screen.getByLabelText('03 — Tell me about the project'), 'New ERP & app')
}

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('buildMailto', () => {
  it('encodes subject and body', () => {
    const url = buildMailto('me@example.com', { name: 'Ana', email: 'a@b.co', message: 'Hi & bye' }, 'Project inquiry — Ana')
    expect(url).toBe(
      'mailto:me@example.com?subject=Project%20inquiry%20%E2%80%94%20Ana&body=Hi%20%26%20bye%0D%0A%0D%0A%E2%80%94%20Ana%20%3Ca%40b.co%3E',
    )
  })
})

describe('ContactForm', () => {
  it('falls back to a mailto: link built from the fields when no endpoint is set', async () => {
    const fetchMock = vi.fn()
    vi.stubGlobal('fetch', fetchMock)
    const { user, openUrl } = setup()

    await fill(user)
    await user.click(screen.getByRole('button', { name: 'Send message' }))

    expect(fetchMock).not.toHaveBeenCalled()
    expect(openUrl).toHaveBeenCalledWith(
      buildMailto('me@example.com', { name: 'Ana Lima', email: 'ana@acme.com', message: 'New ERP & app' }, 'Project inquiry — Ana Lima'),
    )
    expect(openUrl.mock.calls[0][0]).toMatch(/^mailto:me@example\.com\?subject=Project%20inquiry/)
    expect(screen.getByRole('status')).toHaveTextContent('Opening your email app')
  })

  it('treats a blank endpoint as unset', async () => {
    const { user, openUrl } = setup({ endpoint: '  ' })
    await fill(user)
    await user.click(screen.getByRole('button', { name: 'Send message' }))
    expect(openUrl).toHaveBeenCalledTimes(1)
  })

  it('does not submit while required fields are empty', async () => {
    const { user, openUrl } = setup()
    await user.click(screen.getByRole('button', { name: 'Send message' }))
    expect(openUrl).not.toHaveBeenCalled()
    expect(screen.getByLabelText("01 — What's your name?")).toBeInvalid()
    expect(screen.getByRole('status')).toBeEmptyDOMElement()
  })

  it('POSTs JSON to the endpoint, shows sending then success, and resets the form', async () => {
    let resolve!: (r: Response) => void
    const fetchMock = vi.fn(() => new Promise<Response>((r) => (resolve = r)))
    vi.stubGlobal('fetch', fetchMock)
    const { user, openUrl } = setup({ endpoint: 'https://formspree.io/f/abc' })

    await fill(user)
    await user.click(screen.getByRole('button', { name: 'Send message' }))

    expect(screen.getByRole('status')).toHaveTextContent('Sending your message…')
    expect(screen.getByRole('button', { name: 'Send message' })).toBeDisabled()
    expect(fetchMock).toHaveBeenCalledWith('https://formspree.io/f/abc', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ name: 'Ana Lima', email: 'ana@acme.com', message: 'New ERP & app' }),
    })

    resolve(new Response('{}', { status: 200 }))

    expect(await screen.findByText(/Your message was sent/)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Send message' })).toBeEnabled()
    expect(screen.getByLabelText("01 — What's your name?")).toHaveValue('')
    expect(openUrl).not.toHaveBeenCalled()
  })

  it('shows an error and keeps the fields when the endpoint fails', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => new Response('', { status: 500 })))
    const { user } = setup({ endpoint: 'https://formspree.io/f/abc' })

    await fill(user)
    await user.click(screen.getByRole('button', { name: 'Send message' }))

    expect(await screen.findByText(/Something went wrong/)).toBeInTheDocument()
    expect(screen.getByLabelText("01 — What's your name?")).toHaveValue('Ana Lima')
  })

  it('shows an error on network failure', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => Promise.reject(new TypeError('offline'))))
    const { user } = setup({ endpoint: 'https://formspree.io/f/abc' })
    await fill(user)
    await user.click(screen.getByRole('button', { name: 'Send message' }))
    expect(await screen.findByText(/Something went wrong/)).toBeInTheDocument()
  })
})
