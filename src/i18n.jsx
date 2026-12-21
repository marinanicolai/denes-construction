import { createContext, useContext, useEffect, useState } from 'react'

const STORAGE_KEY = 'denes-lang'
const SUPPORTED = ['en', 'es']

// Pick the starting language: ?lang= in the URL, then the visitor's saved
// choice, then their browser language. English is the fallback.
function initialLang() {
  if (typeof window === 'undefined') return 'en'
  const fromUrl = new URLSearchParams(window.location.search).get('lang')
  if (SUPPORTED.includes(fromUrl)) return fromUrl
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (SUPPORTED.includes(saved)) return saved
  } catch {
    // Storage can be blocked (private mode); fall through.
  }
  return (navigator.language || '').toLowerCase().startsWith('es') ? 'es' : 'en'
}

const LanguageContext = createContext({ lang: 'en', setLang: () => {} })

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(initialLang)

  useEffect(() => {
    document.documentElement.lang = lang
    try {
      window.localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      // Ignore storage failures.
    }
  }, [lang])

  return (
    <LanguageContext.Provider value={{ lang, setLang }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLang() {
  return useContext(LanguageContext)
}

// Returns the entry of a { en, es } copy object for the current language.
export function useCopy(copy) {
  const { lang } = useLang()
  return copy[lang] ?? copy.en
}
