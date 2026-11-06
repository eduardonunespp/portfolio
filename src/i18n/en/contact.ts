/** Contact page copy (EN, source of truth for the shape). Contact details live in src/config/site.ts. */
export const contact = {
  eyebrow: 'Contact',
  title: "Have a project in mind? Let's talk.",
  form: {
    nameLabel: "01 — What's your name?",
    namePlaceholder: 'Your name',
    emailLabel: "02 — What's your email?",
    emailPlaceholder: 'you@company.com',
    messageLabel: '03 — Tell me about the project',
    messagePlaceholder: 'Goals, timeline and what you already have',
    submit: 'Send message',
  },
  status: {
    sending: 'Sending your message…',
    success: "Thanks! Your message was sent — I'll get back to you soon.",
    /** Followed by the `errorFallback` link and a period. */
    error: 'Something went wrong while sending. Please try again',
    mailto: 'Opening your email app with the message ready to send…',
    /** Link after the error message, to the pre-filled mailto: */
    errorFallback: 'or email me directly',
  },
  /** Subject of the email delivered by the form endpoint. */
  submissionSubject: (name: string) => `Portfolio contact — ${name}`,
  /** Used when the form falls back to a mailto: link. */
  mailto: {
    subject: (name: string) => `Project inquiry — ${name}`,
  },
  directHeading: 'Or reach out directly',
}

export type ContactDict = typeof contact
