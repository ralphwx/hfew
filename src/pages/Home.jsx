import { Link } from 'react-router'
import ContactDetails from '../components/ContactDetails.jsx'
import ProgramCards from '../components/ProgramCards.jsx'
import Slideshow from '../components/Slideshow.jsx'
import { site } from '../data/site.js'
import { slides } from '../data/slides.js'
import { useLanguage } from '../i18n.jsx'

export default function Home() {
  const { t } = useLanguage()

  return (
    <>
      <title>{t(site.name)}</title>
      <h1 className="visually-hidden">{t(site.name)}</h1>
      <Slideshow slides={slides} />

      <section className="band">
        <div className="container">
          <h2>{t({ en: 'Our Programs', zh: '我们的项目' })}</h2>
          <p>
            {t({
              en: '[Placeholder: one-sentence introduction to the programs.]',
              zh: '[占位文字：用一句话介绍各个项目。]',
            })}
          </p>
          <ProgramCards />
        </div>
      </section>

      <section className="band band-tinted">
        <div className="container">
          <h2>{t({ en: 'About Us', zh: '关于我们' })}</h2>
          <p>{t(site.mission)}</p>
          <p>
            {t({
              en: '[Placeholder: short introduction to the company.]',
              zh: '[占位文字：机构简介。]',
            })}
          </p>
          <Link to="/about" className="button">{t({ en: 'Meet our team', zh: '认识我们的团队' })}</Link>
        </div>
      </section>

      <section className="band">
        <div className="container">
          <h2>{t({ en: 'Contact', zh: '联系我们' })}</h2>
          <p>
            {t({
              en: '[Placeholder: short invitation to get in touch.]',
              zh: '[占位文字：欢迎与我们联系。]',
            })}
          </p>
          <ContactDetails />
        </div>
      </section>

      <section className="band band-donate">
        <div className="container">
          <Link to="/donate" className="button button-donate button-large">
            {t({ en: 'Donate', zh: '捐款' })}
          </Link>
        </div>
      </section>
    </>
  )
}
