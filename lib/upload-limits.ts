/**
 * Vercel refuse toute requête de plus de 4,5 Mo, tous fichiers compris.
 * La limite appliquée garde une petite marge pour le texte du formulaire.
 */
export const UPLOAD_LIMIT_LABEL = '4,5 Mo'
export const MAX_UPLOAD_BYTES = 4_450_000
export const UPLOAD_TYPES = ['application/pdf', 'image/jpeg', 'image/png']

export const formatSize = (bytes: number) =>
  bytes < 100_000
    ? `${Math.max(1, Math.round(bytes / 1000))} Ko`
    : `${(bytes / 1_000_000).toLocaleString('fr-FR', { maximumFractionDigits: 1 })} Mo`
