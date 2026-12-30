import { format } from 'date-fns'
import type { CategoryCode } from '@/types/product'

export const MAX_PEOPLE = 10

type Bookable = { name: string; categoryCode: CategoryCode }

/** Les trajets se réservent par véhicule, pas par personne (même règle que le paiement) */
export const isTransport = ({ name, categoryCode }: Bookable) => {
  const lower = name.toLowerCase()
  return categoryCode === 'SERVICE' && ['transport', 'hôtel', 'vehicule', 'véhicule'].some((word) => lower.includes(word))
}

export const needsDate = (categoryCode: CategoryCode) => categoryCode !== 'VISA'

/** Lien vers le formulaire, avec ce qui a déjà été choisi sur la carte */
export function reservationHref(productId: string, options: { date?: Date; people?: number } = {}) {
  const params = new URLSearchParams({ produit: productId })
  if (options.date) params.set('date', format(options.date, 'yyyy-MM-dd'))
  if (options.people) params.set('personnes', String(options.people))
  return `/reservation?${params}`
}
