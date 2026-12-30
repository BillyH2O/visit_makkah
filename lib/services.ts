export const SERVICE_TYPES = [
  { value: 'omra-privee', label: 'Omra privée', title: 'Omra privée', description: 'Accomplissez votre Omra avec un guide francophone rien que pour vous et vos proches, à Makkah.' },
  { value: 'visites', label: 'Visites', title: 'Visites à Makkah et Médine', description: 'Visitez les lieux saints de Makkah et de Médine avec un guide francophone.' },
  { value: 'transferts', label: 'Transferts', title: 'Transferts aéroport et gare', description: 'Transferts privés entre l’aéroport de Jeddah, la gare et votre hôtel à Makkah.' },
  { value: 'hotel', label: 'Hôtel', title: 'Réservation d’hôtel', description: 'Demandez un devis pour votre hôtel : VisitMakkah réserve pour vous.' },
] as const

export type ServiceType = (typeof SERVICE_TYPES)[number]['value']

export const serviceHref = (type?: ServiceType) => (type ? `/services?type=${type}` : '/services')

// Dans l'ordre : « Aéroport vers Hôtel » est un transfert, pas un hôtel
const KEYWORDS: [ServiceType, string[]][] = [
  ['transferts', ['transfert', 'transport', 'aeroport', 'gare', 'vehicule']],
  ['visites', ['visite']],
  ['hotel', ['hotel']],
  ['omra-privee', ['omra']],
]

/** Type d'un service d'après son nom ; undefined = visible seulement dans « Tout » */
export function serviceType(name: string): ServiceType | undefined {
  const text = name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  return KEYWORDS.find(([, words]) => words.some((word) => text.includes(word)))?.[0]
}
