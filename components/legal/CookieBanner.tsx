'use client'

import { useEffect, useState, useSyncExternalStore } from 'react'
import { useI18n } from '@/components/i18n/I18nProvider'
import Link from '@/components/i18n/Link'
import { usePathname } from 'next/navigation'
import { LEGAL_PATHS } from '@/lib/legal/company'
import { clearAnalyticsCookies, hasAnalyticsConsent, hasDecided, persistConsent, subscribeConsent } from '@/lib/cookies/consent'

const OPEN_EVENT = 'visitmakkah:open-cookie-preferences'

// Refuser est aussi visible qu'accepter
const choiceClass = 'h-11 flex-1 cursor-pointer rounded-lg border-2 border-ink px-4 text-sm font-semibold transition-colors'

export function CookieBanner() {
  const { t } = useI18n()
  const isAdmin = usePathname().startsWith('/admin')
  const decided = useSyncExternalStore(subscribeConsent, hasDecided, () => true)
  const [reopened, setReopened] = useState(false)
  const [customize, setCustomize] = useState(false)
  const [analytics, setAnalytics] = useState(false)
  const visible = !isAdmin && (!decided || reopened)

  useEffect(() => {
    document.documentElement.classList.toggle('cookie-banner-visible', visible)
  }, [visible])

  useEffect(() => {
    const reopen = () => {
      setAnalytics(hasAnalyticsConsent())
      setCustomize(true)
      setReopened(true)
    }
    window.addEventListener(OPEN_EVENT, reopen)
    return () => window.removeEventListener(OPEN_EVENT, reopen)
  }, [])

  const decide = (next: boolean) => {
    const withdrawn = hasAnalyticsConsent() && !next
    persistConsent(next)
    setReopened(false)
    setCustomize(false)
    if (withdrawn) {
      // Le script déjà chargé ne s'arrête qu'avec un rechargement
      clearAnalyticsCookies()
      window.location.reload()
    }
  }

  if (!visible) return null

  return (
    <div
      role="dialog"
      aria-labelledby="cookie-banner-title"
      aria-describedby="cookie-banner-desc"
      className="pointer-events-none fixed inset-x-0 bottom-0 z-[200] p-3 font-body sm:p-6"
    >
      <div className="pointer-events-auto w-full rounded-xl border border-stone-200 bg-white p-5 text-black shadow-2xl sm:max-w-[420px]">
        <h2 id="cookie-banner-title" className="font-display text-lg font-bold text-ink">{t('Vos cookies')}</h2>
        <p id="cookie-banner-desc" className="mt-1.5 text-sm leading-relaxed">
          {t('Certains sont nécessaires au site et au paiement. Avec votre accord, Google en dépose aussi pour mesurer les visites et nous aider à améliorer le site.')}{' '}
          <Link href={LEGAL_PATHS.cookies} className="underline underline-offset-2">{t('En savoir plus')}</Link>
        </p>
        {customize && (
          <div className="mt-4 divide-y divide-stone-200 rounded-lg border border-stone-200 text-sm">
            <p className="flex items-center justify-between gap-3 p-3">
              <span className="font-medium">{t('Nécessaires')}</span>
              <span className="text-stone-600">{t('Toujours actifs')}</span>
            </p>
            <label className="flex cursor-pointer items-center justify-between gap-3 p-3">
              <span>
                <span className="block font-medium">{t('Mesure des visites')}</span>
                <span className="block text-stone-600">Google</span>
              </span>
              <input type="checkbox" checked={analytics} onChange={(e) => setAnalytics(e.target.checked)} className="h-5 w-5 accent-ink" />
            </label>
          </div>
        )}
        <div className="mt-4 flex gap-2">
          {customize ? (
            <button type="button" onClick={() => decide(analytics)} className={`${choiceClass} bg-ink text-white hover:bg-ink/85`}>
              {t('Enregistrer mes choix')}
            </button>
          ) : (
            <>
              <button type="button" onClick={() => decide(false)} className={`${choiceClass} bg-ink text-white hover:bg-ink/85`}>{t('Refuser')}</button>
              <button type="button" onClick={() => decide(true)} className={`${choiceClass} bg-ink text-white hover:bg-ink/85`}>{t('Accepter')}</button>
            </>
          )}
        </div>
        {!customize && (
          <button type="button" onClick={() => setCustomize(true)} className="mt-3 w-full cursor-pointer text-center text-sm underline underline-offset-4">
            {t('Personnaliser')}
          </button>
        )}
      </div>
    </div>
  )
}
