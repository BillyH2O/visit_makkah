/**
 * Vercel refuse toute requête de plus de 4,5 Mo, tous fichiers compris.
 * La limite appliquée garde une petite marge pour le texte du formulaire.
 */
export const UPLOAD_LIMIT_LABEL = '4,5 Mo'
export const MAX_UPLOAD_BYTES = 4_450_000
export const UPLOAD_TYPES = ['application/pdf', 'image/jpeg', 'image/png']

export const formatSize = (bytes: number, t: (text: string) => string, number: (value: number, digits?: number) => string) =>
  bytes < 100_000 ? `${number(Math.max(1, Math.round(bytes / 1000)))} ${t('Ko')}` : `${number(bytes / 1_000_000, 1)} ${t('Mo')}`
