import { site } from '../data/site.js'
import { useLanguage } from '../i18n.jsx'

// Renders the page heading and sets the browser tab title.
export default function PageTitle({ children }) {
  const { t } = useLanguage()

  return (
    <>
      <title>{`${children} | ${t(site.name)}`}</title>
      <h1>{children}</h1>
    </>
  )
}
