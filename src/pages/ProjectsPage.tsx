// STUB — to be replaced by the Projects page owner.
import { LetsTalkCta } from '../components/LetsTalkCta'
import { PageHeader } from '../components/PageHeader'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useI18n } from '../i18n/useI18n'

export default function ProjectsPage() {
  const { t } = useI18n()
  useDocumentTitle(t.common.meta.titles.projects)

  return (
    <>
      <div className="container page">
        <PageHeader eyebrow={t.common.nav.items.projects} title={t.common.nav.items.projects} />
      </div>
      <LetsTalkCta />
    </>
  )
}
