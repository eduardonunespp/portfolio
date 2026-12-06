/** Contact form submission helpers (Web3Forms or FormSubmit JSON POST + mailto fallback). */

export interface ContactFields {
  name: string
  email: string
  message: string
}

/** Default delivery: FormSubmit's AJAX endpoint (no account; activated once by email). */
export const DEFAULT_CONTACT_ENDPOINT = 'https://formsubmit.co/ajax/eduardodevssh@gmail.com'

/** Web3Forms: used whenever an access key is configured (fast, no activation step). */
export const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit'

/** Give up after this long so the form never hangs on "Sending…". */
export const CONTACT_TIMEOUT_MS = 15000

/**
 * Endpoint from VITE_CONTACT_ENDPOINT: set → that URL ('' = mailto fallback);
 * unset → Web3Forms when an access key exists, otherwise the FormSubmit default.
 */
export function resolveContactEndpoint(configured: string | undefined, web3formsKey = ''): string {
  if (configured !== undefined) return configured.trim()
  return web3formsKey.trim() ? WEB3FORMS_ENDPOINT : DEFAULT_CONTACT_ENDPOINT
}

/** `mailto:` URL with subject and body pre-filled from the form fields. */
export function buildMailto(to: string, fields: ContactFields, subject: string): string {
  const body = `${fields.message}\r\n\r\n— ${fields.name} <${fields.email}>`
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

/**
 * JSON body. With a Web3Forms access key: Web3Forms fields. Otherwise FormSubmit
 * (the extra `_` keys are FormSubmit options; Formspree ignores them).
 */
export function buildPayload(fields: ContactFields, subject: string, web3formsKey = ''): Record<string, string> {
  const key = web3formsKey.trim()
  if (key) return { access_key: key, ...fields, subject, from_name: 'Portfolio' }
  return { ...fields, _subject: subject, _template: 'table', _captcha: 'false' }
}

/**
 * POSTs the payload as JSON. Rejects on network errors, timeouts, non-2xx responses and
 * JSON responses that report `success: "false"` (FormSubmit answers 200 for some failures).
 */
export async function sendContact(
  endpoint: string,
  payload: Record<string, string>,
  fetchImpl: typeof fetch = fetch,
  timeoutMs: number = CONTACT_TIMEOUT_MS,
): Promise<void> {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeoutMs)
  let res: Response
  try {
    res = await fetchImpl(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    })
  } finally {
    clearTimeout(timer)
  }
  if (!res.ok) throw new Error(`Contact endpoint responded ${res.status}`)
  let data: unknown
  try {
    data = await res.json()
  } catch {
    return // Non-JSON 2xx: treat as delivered.
  }
  const success = (data as { success?: unknown } | null)?.success
  if (success === false || success === 'false') {
    throw new Error('Contact endpoint reported failure')
  }
}
