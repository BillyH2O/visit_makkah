import { notFound } from 'next/navigation'
import ar from '@/locales/ar'
import arServer from '@/locales/ar.server'
import en from '@/locales/en'
import enServer from '@/locales/en.server'
import arReviews from '@/locales/reviews.ar'
import enReviews from '@/locales/reviews.en'
import { DEFAULT_LOCALE, isLocale, type Locale } from './config'
import { createI18n, type I18n, type Messages } from './translate'

/** Textes envoyés au navigateur. Les autres restent sur le serveur, pour garder des pages légères */
export const clientMessages: Record<Locale, Messages> = { fr: {}, en: { ...en, ...enReviews }, ar: { ...ar, ...arReviews } }

const all: Record<Locale, I18n> = {
  fr: createI18n('fr'),
  en: createI18n('en', { ...en, ...enServer }),
  ar: createI18n('ar', { ...ar, ...arServer }),
}

/** Pour les pages : une langue inconnue donne une page introuvable */
export async function getI18n(params: Promise<{ locale: string }>): Promise<I18n> {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  return all[locale]
}

/** Pour les API et les e-mails : une langue inconnue devient le français */
export const i18nFor = (locale: unknown): I18n => all[isLocale(locale) ? locale : DEFAULT_LOCALE]
