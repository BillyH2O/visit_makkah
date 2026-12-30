/**
 * Identité légale Visit Makkah — Companies House n° 16820773.
 * Adresse de siège : registre public britannique (l’exploitant n’avait plus la domiciliation sous la main).
 */
export const COMPANY = {
  tradeName: 'Visit Makkah',
  legalName: 'VISITMAKKAH LIMITED',
  legalForm: 'Private limited company (société à responsabilité limitée de droit anglais)',
  companyNumber: '16820773',
  registry: 'Companies House (Angleterre et Pays de Galles)',
  registryUrl: 'https://find-and-update.company-information.service.gov.uk/company/16820773',
  incorporatedOn: '30 octobre 2025',
  activity:
    'Services d’accompagnement Hajj et Omra à l’arrivée en Arabie saoudite. La société n’organise pas de voyages au départ de la France.',
  city: 'London, United Kingdom',
  registeredOffice: '72 Halliwick Road, London, England, N10 1AB',
  publicationDirector: 'Benani Mohcen',
  email: 'visitmakkah@visit-makkah.fr',
  phoneDisplay: '+966 54 731 9133',
  phoneTel: '+966547319133',
  siteHost: 'visit-makkah.fr',
  siteUrl: 'https://www.visit-makkah.fr',
  host: {
    name: 'Vercel Inc.',
    address: '440 N Barranca Ave #4133, Covina, CA 91723, États-Unis',
    url: 'https://vercel.com',
  },
  lastUpdated: '30 décembre 2026',
} as const

/** Délai d'annulation remboursée, repris dans la FAQ et les CGV */
export const FREE_CANCELLATION_HOURS = 72

export const WHATSAPP_URL = `https://wa.me/${COMPANY.phoneTel.slice(1)}`

export const LEGAL_PATHS = {
  mentions: '/mentions-legales',
  privacy: '/politique-de-confidentialite',
  cookies: '/politique-cookies',
  cgv: '/conditions-generales-de-vente',
} as const
