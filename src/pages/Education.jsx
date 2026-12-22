import PageTitle from '../components/PageTitle.jsx'
import { useLanguage } from '../i18n.jsx'

export default function Education() {
  const { t } = useLanguage()

  return (
    <>
      <PageTitle>{t({ en: 'Education', zh: '教育' })}</PageTitle>
      <p>
        {t({
          en: '[Placeholder: description of the education program.]',
          zh: '[占位文字：教育项目介绍。]',
        })}
      </p>
    </>
  )
}
