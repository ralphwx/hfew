import { Link } from 'react-router'
import { site } from '../data/site.js'
import { useLanguage } from '../i18n.jsx'

export default function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="site-footer">
      <div className="container">
        <span>© {new Date().getFullYear()} {t(site.name)}</span>
        <Link to="/privacy">{t({ en: 'Privacy Policy', zh: '隐私政策' })}</Link>
      </div>
    </footer>
  )
}
