// STUB — to be replaced by the Contact page owner.
import { PageHeader } from '../components/PageHeader'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useI18n } from '../i18n/useI18n'

export default function ContactPage() {
  const { t } = useI18n()
  useDocumentTitle(t.common.meta.titles.contact)

  return (
    <>
      <div className="container page">
        <PageHeader eyebrow={t.common.nav.items.contact} title={t.common.nav.items.contact} />
      </div>
    </>
  )
}
