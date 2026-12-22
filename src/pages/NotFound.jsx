import { Link } from 'react-router'
import PageTitle from '../components/PageTitle.jsx'
import { useLanguage } from '../i18n.jsx'

export default function NotFound() {
  const { t } = useLanguage()

  return (
    <>
      <PageTitle>{t({ en: 'Page not found', zh: '找不到页面' })}</PageTitle>
      <p><Link to="/">{t({ en: 'Go to the home page', zh: '返回首页' })}</Link></p>
    </>
  )
}
