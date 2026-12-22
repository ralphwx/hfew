import { Link, NavLink } from 'react-router'
import LanguageSwitch from './LanguageSwitch.jsx'
import ProgramsMenu from './ProgramsMenu.jsx'
import { site } from '../data/site.js'
import { useLanguage } from '../i18n.jsx'

export default function Header() {
  const { t } = useLanguage()

  return (
    <header className="site-header">
      <div className="container">
        <Link to="/" className="site-name">{t(site.name)}</Link>
        <nav aria-label={t({ en: 'Main', zh: '主导航' })}>
          <ul>
            <li><NavLink to="/">{t({ en: 'Home', zh: '首页' })}</NavLink></li>
            <li><NavLink to="/about">{t({ en: 'About', zh: '关于我们' })}</NavLink></li>
            <ProgramsMenu />
            <li><NavLink to="/contact">{t({ en: 'Contact', zh: '联系我们' })}</NavLink></li>
          </ul>
        </nav>
        <div className="header-actions">
          <LanguageSwitch />
          <Link to="/donate" className="button button-donate">
            {t({ en: 'Donate', zh: '捐款' })}
          </Link>
        </div>
      </div>
    </header>
  )
}
