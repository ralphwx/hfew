import { createContext, useContext, useEffect, useState } from 'react'

// Text is written as { en: '...', zh: '...' } and displayed with t().
// Text that is the same in both languages can be a plain string.
const STORAGE_KEY = 'language'
const HTML_LANG = { en: 'en', zh: 'zh-Hans' }

const LanguageContext = createContext(null)

// Storage can be blocked by browser privacy settings; the site should still work.
function readSavedLanguage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved in HTML_LANG ? saved : null
  } catch {
    return null
  }
}

function saveLanguage(language) {
  try {
    localStorage.setItem(STORAGE_KEY, language)
  } catch {
    // The choice then lasts only until the page is reloaded.
  }
}

// The first supported language in the browser's preference list, otherwise English.
function detectLanguage() {
  const preferred = navigator.languages ?? [navigator.language]
  return (
    preferred
      .map((tag) => tag.toLowerCase().split('-')[0])
      .find((code) => code in HTML_LANG) ?? 'en'
  )
}

export function LanguageProvider({ children }) {
  // A visitor's earlier choice takes priority over the browser setting.
  const [language, setLanguage] = useState(
    () => readSavedLanguage() ?? detectLanguage(),
  )

  useEffect(() => {
    document.documentElement.lang = HTML_LANG[language]
  }, [language])

  const chooseLanguage = (next) => {
    saveLanguage(next)
    setLanguage(next)
  }

  // Falls back to English when a translation is missing or blank.
  const t = (text) => text[language] || text.en || text

  return (
    <LanguageContext value={{ language, chooseLanguage, t }}>
      {children}
    </LanguageContext>
  )
}

export function useLanguage() {
  return useContext(LanguageContext)
}
