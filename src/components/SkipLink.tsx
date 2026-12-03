import { useI18n } from '../i18n/useI18n'

/** Visually hidden until focused; jumps to <main id="conteudo">. */
export function SkipLink() {
  const { t } = useI18n()
  return (
    <a className="skip" href="#conteudo">
      {t.common.skipLink}
    </a>
  )
}
