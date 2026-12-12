import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { LANGS, type L, type Lang, type LList } from './l'

type Ctx = {
  lang: Lang
  setLang: (l: Lang) => void
  /** Перевести локализованное значение */
  t: (v: L) => string
  tl: (v: LList) => string[]
  /** Встроенный перевод: tx('рус', 'қаз', 'eng') */
  tx: (ru: string, kk: string, en: string) => string
}

const I18nContext = createContext<Ctx | null>(null)
const KEY = 'grafit.lang'

function initialLang(): Lang {
  try {
    const saved = localStorage.getItem(KEY) as Lang | null
    if (saved && LANGS.includes(saved)) return saved
  } catch {
    /* storage unavailable */
  }
  return 'ru'
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang)

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const setLang = useCallback((l: Lang) => {
    setLangState(l)
    try {
      localStorage.setItem(KEY, l)
    } catch {
      /* ignore */
    }
  }, [])

  const value = useMemo<Ctx>(
    () => ({
      lang,
      setLang,
      t: (v) => v[lang] ?? v.ru,
      tl: (v) => v[lang] ?? v.ru,
      tx: (ru, kk, en) => (lang === 'kk' ? kk : lang === 'en' ? en : ru),
    }),
    [lang, setLang],
  )
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n() {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error('useI18n outside I18nProvider')
  return ctx
}

export const LANG_LABEL: Record<Lang, string> = { ru: 'Рус', kk: 'Қаз', en: 'Eng' }
export const LOCALE: Record<Lang, string> = { ru: 'ru-KZ', kk: 'kk-KZ', en: 'en-GB' }
