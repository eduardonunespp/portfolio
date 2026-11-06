/** Contact form submission helpers (FormSubmit/Formspree-style JSON POST + mailto fallback). */

export interface ContactFields {
  name: string
  email: string
  message: string
}

/** Default delivery: FormSubmit's AJAX endpoint (no account; activated once by email). */
export const DEFAULT_CONTACT_ENDPOINT = 'https://formsubmit.co/ajax/eduardodevssh@gmail.com'

/**
 * Endpoint from VITE_CONTACT_ENDPOINT: unset → FormSubmit default; set to an empty string → '' (mailto fallback);
 * anything else → that URL.
 */
export function resolveContactEndpoint(configured: string | undefined): string {
  if (configured === undefined) return DEFAULT_CONTACT_ENDPOINT
  return configured.trim()
}

/** `mailto:` URL with subject and body pre-filled from the form fields. */
export function buildMailto(to: string, fields: ContactFields, subject: string): string {
  const body = `${fields.message}\r\n\r\n— ${fields.name} <${fields.email}>`
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

/** JSON body for FormSubmit (the extra `_` keys are FormSubmit options; Formspree ignores them). */
export function buildPayload(fields: ContactFields, subject: string): Record<string, string> {
  return { ...fields, _subject: subject, _template: 'table', _captcha: 'false' }
}

/**
 * POSTs the payload as JSON. Rejects on network errors, non-2xx responses and
 * JSON responses that report `success: "false"` (FormSubmit answers 200 for some failures).
 */
export async function sendContact(
  endpoint: string,
  payload: Record<string, string>,
  fetchImpl: typeof fetch = fetch,
): Promise<void> {
  const res = await fetchImpl(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(payload),
  })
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
