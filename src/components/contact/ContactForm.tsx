import { useState, type FormEvent } from 'react'
import { useI18n } from '../../i18n/useI18n'
import { buildMailto, buildPayload, sendContact, type ContactFields } from './contactRequest'

type Status = 'idle' | 'sending' | 'success' | 'error' | 'mailto'

interface ContactFormProps {
  /** POST target; an empty string switches the form to the mailto: fallback. */
  endpoint: string
  /** Address used by the mailto: fallback and the "email me directly" link. */
  recipient: string
  /** Web3Forms access key (public); empty → FormSubmit-style payload. */
  web3formsKey?: string
  /** Opens the mailto: URL (injectable for tests). */
  openUrl?: (url: string) => void
}

const defaultOpenUrl = (url: string) => window.location.assign(url)

/** Name / email / message form with native validation, a honeypot and polite status announcements. */
export function ContactForm({ endpoint, recipient, web3formsKey = '', openUrl = defaultOpenUrl }: ContactFormProps) {
  const { t } = useI18n()
  const [status, setStatus] = useState<Status>('idle')
  const [fallbackHref, setFallbackHref] = useState('')
  const copy = t.contact.form

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    if (!form.checkValidity()) {
      form.reportValidity()
      return
    }
    const data = new FormData(form)
    const fields: ContactFields = {
      name: String(data.get('nome') ?? '').trim(),
      email: String(data.get('email') ?? '').trim(),
      message: String(data.get('mensagem') ?? '').trim(),
    }
    const mailto = buildMailto(recipient, fields, t.contact.mailto.subject(fields.name))

    // Honeypot filled → almost certainly a bot: pretend it worked, send nothing.
    if (String(data.get('_honey') ?? '') !== '') {
      form.reset()
      setStatus('success')
      return
    }

    const target = endpoint.trim()
    if (!target) {
      openUrl(mailto)
      setStatus('mailto')
      return
    }

    setStatus('sending')
    try {
      await sendContact(target, buildPayload(fields, t.contact.submissionSubject(fields.name), web3formsKey))
      form.reset()
      setStatus('success')
    } catch {
      setFallbackHref(mailto)
      setStatus('error')
    }
  }

  const sending = status === 'sending'

  return (
    <form className="contact-form" action="#" method="post" onSubmit={handleSubmit} aria-busy={sending}>
      <div className="contact-field">
        <label htmlFor="nome">{copy.nameLabel}</label>
        <input id="nome" name="nome" type="text" autoComplete="name" required placeholder={copy.namePlaceholder} />
      </div>
      <div className="contact-field">
        <label htmlFor="email">{copy.emailLabel}</label>
        <input id="email" name="email" type="email" autoComplete="email" required placeholder={copy.emailPlaceholder} />
      </div>
      <div className="contact-field">
        <label htmlFor="mensagem">{copy.messageLabel}</label>
        <textarea id="mensagem" name="mensagem" rows={3} required placeholder={copy.messagePlaceholder} />
      </div>
      {/* Honeypot: invisible to people and assistive tech; bots tend to fill every field. */}
      <div className="contact-honey" aria-hidden="true">
        <label htmlFor="_honey">Leave this field empty</label>
        <input id="_honey" name="_honey" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <button className="send" type="submit" disabled={sending}>
        {copy.submit}
        <svg
          className="arrow"
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M4 12h16M14 6l6 6-6 6" />
        </svg>
      </button>
      <p role="status" aria-live="polite" className={`contact-status contact-status--${status}`}>
        {status === 'idle' ? '' : t.contact.status[status]}
        {status === 'error' && (
          <>
            {' '}
            <a className="ulink" href={fallbackHref}>
              {t.contact.status.errorFallback}
            </a>
            .
          </>
        )}
      </p>
    </form>
  )
}
