import type { ProductDTO } from '@/types/product'
import type { Locale } from './config'

/** Langues à traduire depuis l'administration */
export type TranslatedLocale = Exclude<Locale, 'fr'>
export type ProductTexts = { title?: string; description?: string; infoLabel?: string; landingBio?: string }
export type ProductTranslations = Partial<Record<TranslatedLocale, ProductTexts>>

/** Textes écrits dans l'administration pour cette langue ; ils passent avant ceux du dossier locales */
export function productTexts(metadata: unknown, locale: Locale): ProductTexts {
  if (locale === 'fr') return {}
  return (metadata as { translations?: ProductTranslations } | null | undefined)?.translations?.[locale] ?? {}
}

/** L'offre avec ses textes dans la langue du visiteur. Le nom ne change pas : il sert à reconnaître le type de service */
export function localizeProduct(product: ProductDTO, locale: Locale): ProductDTO {
  const { translations, ...metadata } = (product.metadata ?? {}) as Record<string, unknown>
  if (!translations) return product
  const { title, description, infoLabel, landingBio } = productTexts({ translations }, locale)
  // Un texte d'accueil qui répète le titre n'est pas affiché : il ne doit pas revenir quand seul le titre est traduit
  const repeatsTitle = !!product.landingBio && (product.detailTitle || product.name).includes(product.landingBio.trim())
  return {
    ...product,
    metadata,
    detailTitle: title || product.detailTitle,
    longDescriptionHtml: description || product.longDescriptionHtml,
    infoLabel: infoLabel || product.infoLabel,
    landingBio: landingBio || (repeatsTitle ? undefined : product.landingBio),
  }
}
