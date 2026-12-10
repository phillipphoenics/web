import { createContext, useContext, useMemo } from 'react'
import type { Language, Localised } from './content/languages'
import { strings } from './content/strings'

export const LanguageContext = createContext<Language>('en')

export function useLocale() {
  const language = useContext(LanguageContext)
  return useMemo(() => {
    const l = (copy: Localised) => copy[language]
    const t = (id: keyof typeof strings) => l(strings[id])
    return { language, t, l }
  }, [language])
}
