import { Link } from 'react-router'
import { programs } from '../data/programs.js'
import { assetUrl } from '../assetUrl.js'
import { useLanguage } from '../i18n.jsx'

export default function ProgramCards() {
  const { t } = useLanguage()

  return (
    <div className="cards">
      {programs.map(({ id, title, description, image, alt, path }) => (
        <article key={id} className="card">
          <img src={assetUrl(image)} alt={t(alt)} width="600" height="400" />
          <div className="card-body">
            <h3><Link to={path}>{t(title)}</Link></h3>
            <p>{t(description)}</p>
          </div>
        </article>
      ))}
    </div>
  )
}
