// STUB — to be replaced by the Experience page owner.
import { LetsTalkCta } from '../components/LetsTalkCta'
import { PageHeader } from '../components/PageHeader'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useI18n } from '../i18n/useI18n'

export default function ExperiencePage() {
  const { t } = useI18n()
  useDocumentTitle(t.common.meta.titles.experience)

  return (
    <>
      <div className="container page">
        <PageHeader eyebrow={t.common.nav.items.experience} title={t.common.nav.items.experience} />
      </div>
      <LetsTalkCta />
    </>
  )
}
