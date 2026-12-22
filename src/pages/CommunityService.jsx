import { Link } from 'react-router'
import PageTitle from '../components/PageTitle.jsx'
import { projects } from '../data/projects.js'
import { useLanguage } from '../i18n.jsx'

export default function CommunityService() {
  const { t } = useLanguage()

  return (
    <>
      <PageTitle>{t({ en: 'Community Service', zh: '社区服务' })}</PageTitle>
      <p>
        {t({
          en: '[Placeholder: introduction to community service work.]',
          zh: '[占位文字：社区服务工作简介。]',
        })}
      </p>
      <h2>{t({ en: 'Community Projects', zh: '社区项目' })}</h2>
      {projects.map(({ id, name, summary, path }) => (
        <section key={id} className="project">
          <h3>{path ? <Link to={path}>{t(name)}</Link> : t(name)}</h3>
          <p>{t(summary)}</p>
        </section>
      ))}
    </>
  )
}
