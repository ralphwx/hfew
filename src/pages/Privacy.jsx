import PageTitle from '../components/PageTitle.jsx'
import { useLanguage } from '../i18n.jsx'

export default function Privacy() {
  const { t } = useLanguage()

  return (
    <>
      <PageTitle>{t({ en: 'Privacy Policy', zh: '隐私政策' })}</PageTitle>
      <p>
        {t({
          en: '[Placeholder: privacy policy text.]',
          zh: '[占位文字：隐私政策内容。]',
        })}
      </p>
    </>
  )
}
