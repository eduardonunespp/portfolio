/** Contact form submission helpers (endpoint POST + mailto fallback). */

export interface ContactFields {
  name: string
  email: string
  message: string
}

/** `mailto:` URL with subject and body pre-filled from the form fields. */
export function buildMailto(to: string, fields: ContactFields, subject: string): string {
  const body = `${fields.message}\r\n\r\n— ${fields.name} <${fields.email}>`
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

/** POSTs the fields as JSON (Formspree-compatible). Rejects on network errors and non-2xx responses. */
export async function sendContact(
  endpoint: string,
  fields: ContactFields,
  fetchImpl: typeof fetch = fetch,
): Promise<void> {
  const res = await fetchImpl(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(fields),
  })
  if (!res.ok) throw new Error(`Contact endpoint responded ${res.status}`)
}
