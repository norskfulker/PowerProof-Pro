import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { ar } from './ar'
import { en, type Dict } from './en'
import { es } from './es'
import { ja } from './ja'
import { ko } from './ko'
import { nl } from './nl'
import { zh } from './zh'

export const LANGS = { en, es, nl, ja, ko, ar, zh } satisfies Record<string, Dict>
export type Lang = keyof typeof LANGS
export const LANG_CODES = Object.keys(LANGS) as Lang[]

const RTL: ReadonlySet<Lang> = new Set(['ar'])
const STORAGE_KEY = 'yoonic-lang'

function isLang(x: unknown): x is Lang {
  return typeof x === 'string' && x in LANGS
}

function detect(): Lang {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (isLang(stored)) return stored
  } catch {
    /* storage unavailable */
  }
  for (const l of navigator.languages ?? [navigator.language]) {
    const base = l.toLowerCase().split('-')[0]
    if (isLang(base)) return base
  }
  return 'en'
}

interface I18n {
  lang: Lang
  t: Dict
  dir: 'ltr' | 'rtl'
  setLang: (l: Lang) => void
}

const I18nContext = createContext<I18n>({ lang: 'en', t: en, dir: 'ltr', setLang: () => {} })
export const useI18n = () => useContext(I18nContext)

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(detect)
  const dir = RTL.has(lang) ? 'rtl' : 'ltr'
  const t = LANGS[lang]

  useEffect(() => {
    const root = document.documentElement
    root.lang = lang === 'zh' ? 'zh-Hans' : lang
    root.dir = dir
    document.title = t.title
  }, [lang, dir, t])

  const setLang = useCallback((l: Lang) => {
    setLangState(l)
    try {
      localStorage.setItem(STORAGE_KEY, l)
    } catch {
      /* storage unavailable */
    }
  }, [])

  const value = useMemo(() => ({ lang, t, dir, setLang }) as I18n, [lang, t, dir, setLang])
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}
