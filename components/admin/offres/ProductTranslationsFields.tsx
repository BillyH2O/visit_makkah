"use client"
import { useEffect, useState } from 'react'
import Image from 'next/image'
import { LANGUAGES, dirOf } from '@/lib/i18n/config'
import type { ProductTexts, ProductTranslations, TranslatedLocale } from '@/lib/i18n/product'
import { createI18n, type I18n } from '@/lib/i18n/translate'
import { cn } from '@/lib/utils'

const languages: { id: TranslatedLocale; label: string }[] = [
  { id: 'en', label: 'Anglais' },
  { id: 'ar', label: 'Arabe' },
]

const fields: { key: keyof ProductTexts; label: string; rows?: number }[] = [
  { key: 'title', label: 'Titre affiché' },
  { key: 'description', label: 'Description (HTML)', rows: 6 },
  { key: 'infoLabel', label: 'Information sous le prix' },
  { key: 'landingBio', label: 'Texte sur la page d’accueil', rows: 2 },
]

const inputClass = 'w-full px-3 py-2 border border-stone-300 rounded-lg bg-white outline-none focus:border-primary'

/** Un champ vide n'est pas enregistré : le site reprend alors sa traduction d'origine */
export function cleanTranslations(value: ProductTranslations): ProductTranslations | undefined {
  const languagesWithText = Object.entries(value).flatMap(([locale, texts]) => {
    const filled = Object.entries(texts ?? {}).flatMap(([key, text]) => (text?.trim() ? [[key, text.trim()]] : []))
    return filled.length ? [[locale, Object.fromEntries(filled)]] : []
  })
  return languagesWithText.length ? Object.fromEntries(languagesWithText) : undefined
}

type Props = {
  french: Required<ProductTexts>
  value: ProductTranslations
  onChange: (value: ProductTranslations) => void
  /** Titre et description écrits dans le code pour certaines sadaqas */
  fixedInCode?: boolean
}

export default function ProductTranslationsFields({ french, value, onChange, fixedInCode = false }: Props) {
  const [locale, setLocale] = useState<TranslatedLocale>('en')
  const [site, setSite] = useState<Record<TranslatedLocale, I18n> | null>(null)

  // Traductions d'origine du site, chargées seulement ici
  useEffect(() => {
    let cancelled = false
    Promise.all([import('@/locales/en'), import('@/locales/ar')])
      .then(([en, ar]) => {
        if (!cancelled) setSite({ en: createI18n('en', en.default), ar: createI18n('ar', ar.default) })
      })
      .catch((error) => console.error('[traductions]', error))
    return () => {
      cancelled = true
    }
  }, [])

  const visible = fields.filter(({ key }) => french[key].trim() || value.en?.[key] || value.ar?.[key])
  const isMissing = (id: TranslatedLocale, key: keyof ProductTexts) =>
    !!site && !!french[key].trim() && !value[id]?.[key]?.trim() && !site[id].known(french[key])
  const setText = (key: keyof ProductTexts, text: string) => onChange({ ...value, [locale]: { ...value[locale], [key]: text } })

  return (
    <fieldset className="rounded-lg border border-stone-200 p-4">
      <legend className="px-1 text-sm font-semibold">Traductions</legend>
      <p className="text-sm text-stone-600">
        Laissez un champ vide pour garder la traduction du site. Si vous changez le français, vérifiez aussi ces textes.
      </p>
      {fixedInCode && (
        <p className="mt-2 text-sm text-stone-600">
          Pour cette sadaqa, le titre et le texte de la page sont fixés dans le code. Le titre écrit ici sert au paiement et aux e-mails.
        </p>
      )}

      <div className="mt-4 flex flex-wrap gap-2">
        {languages.map(({ id, label }) => {
          const missing = visible.filter(({ key }) => isMissing(id, key)).length
          return (
            <button
              key={id}
              type="button"
              aria-pressed={locale === id}
              onClick={() => setLocale(id)}
              className={cn(
                'inline-flex h-10 items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors',
                locale === id ? 'border-ink bg-ink text-white' : 'border-stone-300 bg-white text-stone-700 hover:border-primary'
              )}
            >
              <Image src={LANGUAGES[id].flag} alt="" width={20} height={15} unoptimized className="rounded-sm" />
              {label}
              {missing > 0 && <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-900">{missing} à traduire</span>}
            </button>
          )
        })}
      </div>

      <div className="mt-4 space-y-4">
        {visible.map(({ key, label, rows }) => {
          const text = value[locale]?.[key] ?? ''
          const missing = isMissing(locale, key)
          const current = site && french[key].trim() && !missing ? site[locale].html(french[key]) : ''
          const id = `translation-${locale}-${key}`
          const props = {
            id,
            value: text,
            dir: dirOf(locale),
            lang: locale,
            placeholder: missing ? '' : current,
            'aria-describedby': `${id}-status`,
            className: inputClass,
            onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setText(key, e.target.value),
          }
          return (
            <div key={key}>
              <label htmlFor={id} className="mb-1 block text-sm font-medium">{label}</label>
              {rows ? <textarea rows={rows} {...props} /> : <input type="text" {...props} />}
              <p id={`${id}-status`} className={cn('mt-1 text-xs', missing ? 'font-medium text-amber-800' : 'text-stone-500')}>
                {text.trim() ? 'Votre texte s’affiche sur le site.' : missing ? 'Pas encore traduit : le texte français s’affiche.' : 'La traduction du site s’affiche.'}
                {!text && current && (
                  <button type="button" onClick={() => setText(key, current)} className="ms-2 font-medium text-ink underline">
                    La modifier
                  </button>
                )}
              </p>
            </div>
          )
        })}
      </div>
    </fieldset>
  )
}
