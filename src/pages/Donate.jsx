import PageTitle from '../components/PageTitle.jsx'
import { useLanguage } from '../i18n.jsx'

export default function Donate() {
  const { t } = useLanguage()

  return (
    <>
      <PageTitle>{t({ en: 'Donate', zh: '捐款' })}</PageTitle>
      <p>
        {t({
          en: '[Placeholder: how to donate. Add a link to your donation provider here.]',
          zh: '[占位文字：捐款方式。请在此处添加捐款平台的链接。]',
        })}
      </p>
    </>
  )
}
