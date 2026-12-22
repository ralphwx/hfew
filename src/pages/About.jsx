import PageTitle from '../components/PageTitle.jsx'
import TeamMember from '../components/TeamMember.jsx'
import { site } from '../data/site.js'
import { team } from '../data/team.js'
import { useLanguage } from '../i18n.jsx'

export default function About() {
  const { t } = useLanguage()

  return (
    <>
      <PageTitle>{t({ en: 'About', zh: '关于我们' })}</PageTitle>
      <h2>{t({ en: 'Our Mission', zh: '我们的使命' })}</h2>
      <p>{t(site.mission)}</p>
      <h2>{t({ en: 'Our Team', zh: '我们的团队' })}</h2>
      <div>
        {team.map((member) => (
          <TeamMember key={member.id} member={member} />
        ))}
      </div>
    </>
  )
}
