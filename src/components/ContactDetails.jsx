import { site } from '../data/site.js'
import { useLanguage } from '../i18n.jsx'

export default function ContactDetails() {
  const { t } = useLanguage()

  return (
    <dl className="contact-details">
      <div>
        <dt>{t({ en: 'Email', zh: '电子邮箱' })}</dt>
        <dd>{t(site.email)}</dd>
      </div>
      <div>
        <dt>{t({ en: 'Phone', zh: '电话' })}</dt>
        <dd>{t(site.phone)}</dd>
      </div>
      <div>
        <dt>{t({ en: 'Address', zh: '地址' })}</dt>
        <dd>{t(site.address)}</dd>
      </div>
    </dl>
  )
}
