import ContactDetails from '../components/ContactDetails.jsx'
import PageTitle from '../components/PageTitle.jsx'
import { useLanguage } from '../i18n.jsx'

export default function Contact() {
  const { t } = useLanguage()

  return (
    <>
      <PageTitle>{t({ en: 'Contact', zh: '联系我们' })}</PageTitle>
      <ContactDetails />
    </>
  )
}
