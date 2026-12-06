import { ContactChannels } from '../components/contact/ContactChannels'
import { ContactForm } from '../components/contact/ContactForm'
import { resolveContactEndpoint } from '../components/contact/contactRequest'
import { PageHeader } from '../components/PageHeader'
import { site } from '../config/site'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import { useI18n } from '../i18n/useI18n'
import './ContactPage.css'

export default function ContactPage() {
  const { t } = useI18n()
  useDocumentTitle(t.common.meta.titles.contact)

  return (
    <div className="container page contact-page">
      <PageHeader eyebrow={t.contact.eyebrow} title={t.contact.title} />
      <div className="contact-layout">
        <ContactForm
          endpoint={resolveContactEndpoint(site.contactEndpoint, site.web3formsKey)}
          recipient={site.email}
          web3formsKey={site.web3formsKey}
        />
        <ContactChannels />
      </div>
    </div>
  )
}
