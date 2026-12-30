export const LOCALES = ['fr', 'en', 'ar'] as const
export type Locale = (typeof LOCALES)[number]
export const DEFAULT_LOCALE: Locale = 'fr'

/** Nom de chaque langue dans sa propre langue, avec son drapeau */
export const LANGUAGES: Record<Locale, { label: string; flag: string; intl: string; og: string }> = {
  fr: { label: 'Français', flag: '/images/flags/fr.svg', intl: 'fr-FR', og: 'fr_FR' },
  en: { label: 'English', flag: '/images/flags/gb.svg', intl: 'en-GB', og: 'en_GB' },
  // Calendrier grégorien et chiffres 1 2 3, comme les prix et les numéros du site
  ar: { label: 'العربية', flag: '/images/flags/sa.svg', intl: 'ar-EG-u-ca-gregory-nu-latn', og: 'ar_SA' },
}

export const isLocale = (value: unknown): value is Locale => LOCALES.includes(value as Locale)
export const dirOf = (locale: Locale) => (locale === 'ar' ? 'rtl' : 'ltr')

/** « /en/visa » → « /visa » ; une adresse sans langue ne change pas */
export function stripLocale(path: string): string {
  const match = path.match(/^\/(fr|en|ar)(?=[/?#]|$)/)
  if (!match) return path
  const rest = path.slice(match[0].length)
  return rest.startsWith('/') ? rest : `/${rest}`
}

/** Le français garde ses adresses d'origine ; les autres langues ont un préfixe. Les liens externes ne changent pas */
export function localizePath(path: string, locale: Locale): string {
  if (!path.startsWith('/') || path.startsWith('//')) return path
  const bare = stripLocale(path)
  if (locale === DEFAULT_LOCALE) return bare
  return `/${locale}${bare === '/' ? '' : bare.replace(/^\/(?=[?#])/, '')}`
}
