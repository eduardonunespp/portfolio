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
    messageLabel: '03 — Conte um pouco sobre o projeto',
    messagePlaceholder: 'Objetivos, prazos e o que você já tem',
    submit: 'Enviar mensagem',
  },
  status: {
    sending: 'Enviando sua mensagem…',
    success: 'Obrigado! Sua mensagem foi enviada. Retorno em breve.',
    error: 'Não foi possível enviar a mensagem. Tente novamente',
    mailto: 'Abrindo seu aplicativo de e-mail com a mensagem pronta para envio…',
    errorFallback: 'ou me envie um e-mail diretamente',
  },
  submissionSubject: (name: string) => `Contato pelo portfólio — ${name}`,
  mailto: {
    subject: (name: string) => `Proposta de projeto — ${name}`,
  },
  directHeading: 'Ou fale comigo diretamente',
}
