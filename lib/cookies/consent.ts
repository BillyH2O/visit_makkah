export const CONSENT_STORAGE_KEY = 'visitmakkah_cookie_consent'
// 3 : le bandeau annonce la mesure d'audience, les anciens choix sont redemandés
export const CONSENT_VERSION = 3
export const MAX_AGE_DAYS = 180
const CHANGE_EVENT = 'visitmakkah:consent-change'

export type CookieConsent = {
  version: number
  necessary: true
  analytics: boolean
  decidedAt: string
}

export function parseConsent(raw: string | null | undefined): CookieConsent | null {
  if (!raw) return null
  try {
    const parsed = JSON.parse(raw) as Partial<CookieConsent>
    if (parsed.version !== CONSENT_VERSION || parsed.necessary !== true) return null
    if (typeof parsed.analytics !== 'boolean' || typeof parsed.decidedAt !== 'string') return null
    if (!(Date.now() - Date.parse(parsed.decidedAt) < MAX_AGE_DAYS * 86_400_000)) return null
    return {
      version: CONSENT_VERSION,
      necessary: true,
      analytics: parsed.analytics,
      decidedAt: parsed.decidedAt,
    }
  } catch {
    return null
  }
}

export function getStoredConsent(): CookieConsent | null {
  if (typeof window === 'undefined') return null
  return parseConsent(window.localStorage.getItem(CONSENT_STORAGE_KEY))
}

export const hasDecided = () => getStoredConsent() !== null
export const hasAnalyticsConsent = () => getStoredConsent()?.analytics ?? false

export function subscribeConsent(onChange: () => void) {
  window.addEventListener(CHANGE_EVENT, onChange)
  window.addEventListener('storage', onChange)
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange)
    window.removeEventListener('storage', onChange)
  }
}

/** Efface les cookies de Google Analytics quand le visiteur retire son accord */
export function clearAnalyticsCookies() {
  const parts = window.location.hostname.split('.')
  const domains = ['', ...parts.map((_, i) => `; Domain=.${parts.slice(i).join('.')}`)]
  for (const cookie of document.cookie.split(';')) {
    const name = cookie.split('=')[0].trim()
    if (!/^_(ga|gid|gat|gcl)/.test(name)) continue
    for (const domain of domains) document.cookie = `${name}=; Path=/; Max-Age=0${domain}`
  }
}

export function persistConsent(analytics: boolean): CookieConsent {
  const consent: CookieConsent = {
    version: CONSENT_VERSION,
    necessary: true,
    analytics,
    decidedAt: new Date().toISOString(),
  }
  window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(consent))
  document.cookie = `${CONSENT_STORAGE_KEY}=1; Path=/; Max-Age=${60 * 60 * 24 * MAX_AGE_DAYS}; SameSite=Lax`
  window.dispatchEvent(new Event(CHANGE_EVENT))
  return consent
}

export function openCookiePreferences() {
  window.dispatchEvent(new Event('visitmakkah:open-cookie-preferences'))
}
