import PageTitle from '../components/PageTitle.jsx'
import ProgramCards from '../components/ProgramCards.jsx'
import { useLanguage } from '../i18n.jsx'

export default function Programs() {
  const { t } = useLanguage()

  return (
    <>
      <PageTitle>{t({ en: 'Programs', zh: '项目' })}</PageTitle>
      <p>
        {t({
          en: '[Placeholder: overview of the programs.]',
          zh: '[占位文字：项目概述。]',
        })}
      </p>
      <ProgramCards />
    </>
  )
}
