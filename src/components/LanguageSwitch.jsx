import { useLanguage } from '../i18n.jsx'

// Shows the other language, written in that language so its readers recognize it.
export default function LanguageSwitch() {
  const { language, chooseLanguage } = useLanguage()
  const other =
    language === 'en'
      ? { code: 'zh', lang: 'zh-Hans', label: '中文' }
      : { code: 'en', lang: 'en', label: 'English' }

  return (
    <button
      type="button"
      className="language-switch"
      lang={other.lang}
      onClick={() => chooseLanguage(other.code)}
    >
      {other.label}
    </button>
  )
}
