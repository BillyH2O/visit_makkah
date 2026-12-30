import type { Metadata } from 'next'
import { DEFAULT_LOCALE, LANGUAGES, LOCALES, localizePath } from './config'
import type { I18n } from './translate'

/** Adresses de la page dans chaque langue, pour que Google propose la bonne */
export const languageAlternates = (path: string, base = '') => ({
  ...Object.fromEntries(LOCALES.map((locale) => [locale, `${base}${localizePath(path, locale)}`])),
  'x-default': `${base}${localizePath(path, DEFAULT_LOCALE)}`,
})

type Page = { path: string; title: string; description?: string; keywords?: string[] }

/** Titre, description, partage et adresses d'une page, traduits */
export function pageMetadata(i18n: I18n, { path, title, description, keywords }: Page): Metadata {
  const translated = { title: i18n.t(title), description: description && i18n.t(description) }
  const url = i18n.path(path)
  return {
    ...translated,
    ...(keywords && i18n.locale === DEFAULT_LOCALE ? { keywords } : {}),
    openGraph: { ...translated, url, type: 'website', locale: LANGUAGES[i18n.locale].og, siteName: 'VisitMakkah', images: ['/images/og_logo.png'] },
    twitter: translated,
    alternates: { canonical: url, languages: languageAlternates(path) },
  }
}
