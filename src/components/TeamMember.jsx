import { assetUrl } from '../assetUrl.js'
import { useLanguage } from '../i18n.jsx'

export default function TeamMember({ member }) {
  const { t } = useLanguage()
  const { name, position, qualifications, blurb, photo } = member

  return (
    <section className="team-member">
      <img src={assetUrl(photo)} alt={t({ en: `Portrait of ${t(name)}`, zh: `${t(name)}的照片` })} width="400" height="400" />
      <div>
        <h3>{t(name)}</h3>
        <p><strong>{t(position)}</strong></p>
        <ul>
          {t(qualifications).map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p>{t(blurb)}</p>
      </div>
    </section>
  )
}
