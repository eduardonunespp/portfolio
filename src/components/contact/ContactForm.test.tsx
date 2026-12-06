import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { I18nProvider, LANG_STORAGE_KEY } from '../../i18n/I18nProvider'
import { ContactForm } from './ContactForm'
import {
  buildMailto,
  buildPayload,
  DEFAULT_CONTACT_ENDPOINT,
  WEB3FORMS_ENDPOINT,
  resolveContactEndpoint,
  sendContact,
} from './contactRequest'

const ENDPOINT = 'https://formsubmit.example/ajax/me@example.com'
const FIELDS = { name: 'Ana Lima', email: 'ana@acme.com', message: 'New ERP & app' }

function setup(props: Partial<Parameters<typeof ContactForm>[0]> = {}) {
  const openUrl = vi.fn()
  const user = userEvent.setup()
  render(
    <I18nProvider>
      <ContactForm endpoint={ENDPOINT} recipient="me@example.com" openUrl={openUrl} {...props} />
    </I18nProvider>,
  )
  return { user, openUrl }
}

async function fill(user: ReturnType<typeof userEvent.setup>) {
  await user.type(screen.getByLabelText("01 — What's your name?"), FIELDS.name)
  await user.type(screen.getByLabelText("02 — What's your email?"), FIELDS.email)
  await user.type(screen.getByLabelText('03 — Tell me about the project'), FIELDS.message)
}

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } })

let fetchMock: ReturnType<typeof vi.fn>
beforeEach(() => {
  // Never reach FormSubmit from tests.
  fetchMock = vi.fn(async () => json({ success: 'true' }))
  vi.stubGlobal('fetch', fetchMock)
})
afterEach(() => {
  vi.unstubAllGlobals()
})

describe('contactRequest', () => {
  it('encodes the mailto subject and body', () => {
    const url = buildMailto('me@example.com', { name: 'Ana', email: 'a@b.co', message: 'Hi & bye' }, 'Project inquiry — Ana')
    expect(url).toBe(
      'mailto:me@example.com?subject=Project%20inquiry%20%E2%80%94%20Ana&body=Hi%20%26%20bye%0D%0A%0D%0A%E2%80%94%20Ana%20%3Ca%40b.co%3E',
    )
  })

  it('defaults to FormSubmit, honours an override and treats an empty string as mailto', () => {
    expect(DEFAULT_CONTACT_ENDPOINT).toBe('https://formsubmit.co/ajax/eduardodevssh@gmail.com')
    expect(resolveContactEndpoint(undefined)).toBe(DEFAULT_CONTACT_ENDPOINT)
    expect(resolveContactEndpoint('https://formspree.io/f/abc')).toBe('https://formspree.io/f/abc')
    expect(resolveContactEndpoint('')).toBe('')
    expect(resolveContactEndpoint('  ')).toBe('')
  })

  it('switches to Web3Forms when an access key is configured', () => {
    expect(resolveContactEndpoint(undefined, 'key-123')).toBe(WEB3FORMS_ENDPOINT)
    expect(resolveContactEndpoint(undefined, '  ')).toBe(DEFAULT_CONTACT_ENDPOINT)
    expect(resolveContactEndpoint('', 'key-123')).toBe('')
    expect(buildPayload(FIELDS, 'Portfolio contact — Ana Lima', 'key-123')).toEqual({
      access_key: 'key-123',
      ...FIELDS,
      subject: 'Portfolio contact — Ana Lima',
      from_name: 'Portfolio',
    })
  })

  it('aborts and rejects when the endpoint does not answer in time', async () => {
    const hang: typeof fetch = (_url, init) =>
      new Promise((_resolve, reject) => {
        init?.signal?.addEventListener('abort', () => reject(new DOMException('Aborted', 'AbortError')))
      })
    await expect(sendContact(ENDPOINT, {}, hang, 20)).rejects.toThrow()
  })

  it('adds the FormSubmit options to the payload', () => {
    expect(buildPayload(FIELDS, 'Portfolio contact — Ana Lima')).toEqual({
      ...FIELDS,
      _subject: 'Portfolio contact — Ana Lima',
      _template: 'table',
      _captcha: 'false',
    })
  })

  it('rejects on success:"false", non-2xx and network errors; accepts non-JSON 2xx', async () => {
    await expect(sendContact(ENDPOINT, {}, async () => json({ success: 'false' }))).rejects.toThrow()
    await expect(sendContact(ENDPOINT, {}, async () => json({ success: false }))).rejects.toThrow()
    await expect(sendContact(ENDPOINT, {}, async () => json({}, 500))).rejects.toThrow()
    await expect(sendContact(ENDPOINT, {}, async () => Promise.reject(new TypeError('offline')))).rejects.toThrow()
    await expect(sendContact(ENDPOINT, {}, async () => new Response('ok', { status: 200 }))).resolves.toBeUndefined()
    await expect(sendContact(ENDPOINT, {}, async () => json({ success: 'true' }))).resolves.toBeUndefined()
  })
})

describe('ContactForm', () => {
  it('POSTs the FormSubmit JSON, shows sending then success, and resets the form', async () => {
    let resolve!: (r: Response) => void
    fetchMock.mockImplementation(() => new Promise<Response>((r) => (resolve = r)))
    const { user, openUrl } = setup()

    await fill(user)
    await user.click(screen.getByRole('button', { name: 'Send message' }))

    expect(screen.getByRole('status')).toHaveTextContent('Sending your message…')
    expect(screen.getByRole('button', { name: 'Send message' })).toBeDisabled()
    expect(fetchMock).toHaveBeenCalledWith(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        ...FIELDS,
        _subject: 'Portfolio contact — Ana Lima',
        _template: 'table',
        _captcha: 'false',
      }),
      signal: expect.any(AbortSignal),
    })

    resolve(json({ success: 'true', message: 'The form was submitted successfully.' }))

    expect(await screen.findByText(/Your message was sent/)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Send message' })).toBeEnabled()
    expect(screen.getByLabelText("01 — What's your name?")).toHaveValue('')
    expect(openUrl).not.toHaveBeenCalled()
  })

  it('uses the pt-BR subject when the site is in Portuguese', async () => {
    window.localStorage.setItem(LANG_STORAGE_KEY, 'pt')
    const user = userEvent.setup()
    render(
      <I18nProvider>
        <ContactForm endpoint={ENDPOINT} recipient="me@example.com" />
      </I18nProvider>,
    )
    await user.type(screen.getByLabelText('01 — Qual é o seu nome?'), 'Ana')
    await user.type(screen.getByLabelText('02 — Qual é o seu e-mail?'), 'a@b.co')
    await user.type(screen.getByLabelText(/^03 —/), 'Oi')
    await user.click(screen.getByRole('button', { name: 'Enviar mensagem' }))
    expect(JSON.parse(fetchMock.mock.calls[0][1].body)._subject).toBe('Contato pelo portfólio — Ana')
  })

  it('treats success:"false" as an error, keeps the fields and offers a mailto link', async () => {
    fetchMock.mockImplementation(async () => json({ success: 'false', message: 'Form should POST' }))
    const { user } = setup()

    await fill(user)
    await user.click(screen.getByRole('button', { name: 'Send message' }))

    const status = await screen.findByRole('status')
    expect(await screen.findByText(/Something went wrong/)).toBeInTheDocument()
    expect(status).toHaveTextContent('Something went wrong while sending. Please try again or email me directly.')
    expect(screen.getByRole('link', { name: 'or email me directly' })).toHaveAttribute(
      'href',
      buildMailto('me@example.com', FIELDS, 'Project inquiry — Ana Lima'),
    )
    expect(screen.getByLabelText("01 — What's your name?")).toHaveValue('Ana Lima')
  })

  it('shows the error state on HTTP and network failures', async () => {
    fetchMock.mockImplementation(async () => json({}, 500))
    const { user } = setup()
    await fill(user)
    await user.click(screen.getByRole('button', { name: 'Send message' }))
    expect(await screen.findByText(/Something went wrong/)).toBeInTheDocument()

    fetchMock.mockImplementation(async () => Promise.reject(new TypeError('offline')))
    await user.click(screen.getByRole('button', { name: 'Send message' }))
    expect(await screen.findByText(/Something went wrong/)).toBeInTheDocument()
    expect(fetchMock).toHaveBeenCalledTimes(2)
  })

  it('pretends success without sending when the honeypot is filled', async () => {
    const { user, openUrl } = setup()
    await fill(user)
    const honey = document.querySelector<HTMLInputElement>('input[name="_honey"]')!
    expect(honey).toHaveAttribute('tabindex', '-1')
    expect(honey).toHaveAttribute('autocomplete', 'off')
    expect(honey.closest('[aria-hidden="true"]')).not.toBeNull()
    honey.value = 'http://spam.example'

    await user.click(screen.getByRole('button', { name: 'Send message' }))

    expect(await screen.findByText(/Your message was sent/)).toBeInTheDocument()
    expect(fetchMock).not.toHaveBeenCalled()
    expect(openUrl).not.toHaveBeenCalled()
  })

  it('keeps the honeypot out of the accessible form', () => {
    setup()
    expect(screen.getAllByRole('textbox')).toHaveLength(3)
  })

  it('falls back to a mailto: link only when the endpoint is an empty string', async () => {
    const { user, openUrl } = setup({ endpoint: '' })

    await fill(user)
    await user.click(screen.getByRole('button', { name: 'Send message' }))

    expect(fetchMock).not.toHaveBeenCalled()
    expect(openUrl).toHaveBeenCalledWith(buildMailto('me@example.com', FIELDS, 'Project inquiry — Ana Lima'))
    expect(screen.getByRole('status')).toHaveTextContent('Opening your email app')
  })

  it('does not submit while required fields are empty', async () => {
    const { user, openUrl } = setup()
    await user.click(screen.getByRole('button', { name: 'Send message' }))
    expect(fetchMock).not.toHaveBeenCalled()
    expect(openUrl).not.toHaveBeenCalled()
    expect(screen.getByLabelText("01 — What's your name?")).toBeInvalid()
    expect(screen.getByRole('status')).toBeEmptyDOMElement()
  })
})
