import { Link } from 'react-router'
import PageTitle from '../components/PageTitle.jsx'
import { useLanguage } from '../i18n.jsx'

export default function CooperativeCommunication() {
  const { t } = useLanguage()

  return (
    <>
      <p><Link to="/community-service">← {t({ en: 'Community Service', zh: '社区服务' })}</Link></p>
      <PageTitle>{t({ en: 'Cooperative Communication', zh: '合作沟通' })}</PageTitle>
      <p>
        {t({
          en: '[Placeholder: description of Cooperative Communication.]',
          zh: '[占位文字：“合作沟通”项目介绍。]',
        })}
      </p>
    </>
  )
}
