import type { ContactDict } from '../en/contact'

/** Contact page copy (pt-BR). Must satisfy the EN shape. */
export const contact: ContactDict = {
  eyebrow: 'Contato',
  title: 'Tem um projeto em mente? Vamos conversar.',
  form: {
    nameLabel: '01 — Qual é o seu nome?',
    namePlaceholder: 'Seu nome',
    emailLabel: '02 — Qual é o seu e-mail?',
    emailPlaceholder: 'voce@empresa.com',
    messageLabel: '03 — Conte-me sobre o projeto',
    messagePlaceholder: 'Objetivos, prazos e o que você já tem',
    submit: 'Enviar mensagem',
  },
  status: {
    sending: 'Enviando sua mensagem…',
    success: 'Obrigado! Sua mensagem foi enviada — retorno em breve.',
    error: 'Algo deu errado no envio. Tente novamente',
    mailto: 'Abrindo seu app de e-mail com a mensagem pronta para enviar…',
    errorFallback: 'ou me envie um e-mail diretamente',
  },
  submissionSubject: (name: string) => `Contato pelo portfólio — ${name}`,
  mailto: {
    subject: (name: string) => `Proposta de projeto — ${name}`,
  },
  directHeading: 'Ou fale comigo diretamente',
}
