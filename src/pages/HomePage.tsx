import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useI18n } from '../i18n/useI18n'

export default function HomePage() {
  const { t } = useI18n()
  useDocumentTitle(t.common.meta.titles.home)
  return <h1>{t.home.hero.title}</h1>
}
