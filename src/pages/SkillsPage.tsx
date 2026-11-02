// STUB — to be replaced by the Skills page owner.
import { LetsTalkCta } from '../components/LetsTalkCta'
import { PageHeader } from '../components/PageHeader'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useI18n } from '../i18n/useI18n'

export default function SkillsPage() {
  const { t } = useI18n()
  useDocumentTitle(t.common.meta.titles.skills)

  return (
    <>
      <div className="container page">
        <PageHeader eyebrow={t.common.nav.items.skills} title={t.common.nav.items.skills} />
      </div>
      <LetsTalkCta />
    </>
  )
}
