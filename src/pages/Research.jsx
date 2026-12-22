import PageTitle from '../components/PageTitle.jsx'
import { useLanguage } from '../i18n.jsx'

export default function Research() {
  const { t } = useLanguage()

  return (
    <>
      <PageTitle>{t({ en: 'Research', zh: '研究' })}</PageTitle>
      <p>
        {t({
          en: '[Placeholder: description of the research program.]',
          zh: '[占位文字：研究项目介绍。]',
        })}
      </p>
    </>
  )
}
