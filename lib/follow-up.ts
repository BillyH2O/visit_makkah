/** Suivi des clients : demandes du formulaire et paiements en ligne, enregistrés dans Order.metadata */
export const FOLLOW_UP_STATUSES = [
  { value: 'new', label: 'Nouveau', className: 'bg-primary text-ink' },
  { value: 'contacted', label: 'Contacté', className: 'bg-amber-100 text-amber-900' },
  { value: 'confirmed', label: 'Confirmé', className: 'bg-ink text-white' },
  { value: 'paid', label: 'Payé', className: 'bg-green-100 text-green-900' },
  { value: 'done', label: 'Terminé', className: 'bg-stone-200 text-stone-700' },
  { value: 'cancelled', label: 'Annulé', className: 'bg-red-100 text-red-800' },
] as const

export type FollowUpStatus = (typeof FOLLOW_UP_STATUSES)[number]['value']

export const isFollowUpStatus = (value: unknown): value is FollowUpStatus =>
  FOLLOW_UP_STATUSES.some((status) => status.value === value)

export const followUpLabel = (value: FollowUpStatus) =>
  FOLLOW_UP_STATUSES.find((status) => status.value === value)?.label ?? value

export type FollowUp = {
  status?: FollowUpStatus
  history?: { status: FollowUpStatus; at: string }[]
  notes?: { text: string; at: string }[]
}

export type OrderMetadata = {
  source?: 'form'
  name?: string
  peopleCount?: number
  /** Unité du nombre : personnes, véhicules ou quantité */
  unit?: string
  followUp?: FollowUp
  /** Langue du site au moment de la demande */
  locale?: string
  sadaqa?: unknown
}

/** Une ligne du suivi, telle que l'API l'envoie au dashboard */
export type AdminRequest = {
  id: string
  number: string
  source: 'form' | 'online'
  payment: 'none' | 'paid' | 'refunded'
  name: string
  email: string
  phone: string
  product: string
  dedication: string
  people: number | null
  unit: string
  /** Centimes ; prix total pour une demande, montant encaissé pour un paiement. 0 = sur devis */
  amount: number
  currency: string
  date: string | null
  createdAt: string
  status: FollowUpStatus
  history: { status: FollowUpStatus; at: string }[]
  notes: { text: string; at: string }[]
}

/** Numéro au format attendu par wa.me ; un 0 initial est lu comme un numéro français */
export function whatsappNumber(phone: string) {
  const digits = phone.replace(/\(0\)/g, '').replace(/\D/g, '')
  if (phone.trim().startsWith('+')) return digits
  if (digits.startsWith('00')) return digits.slice(2)
  return digits.startsWith('0') ? `33${digits.slice(1)}` : digits
}
