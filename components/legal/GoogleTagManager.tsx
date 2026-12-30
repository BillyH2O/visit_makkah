'use client'

import { usePathname } from 'next/navigation'
import Script from 'next/script'
import { useSyncExternalStore } from 'react'
import { hasAnalyticsConsent, subscribeConsent } from '@/lib/cookies/consent'

const GTM_ID = 'GTM-KN63WWRQ'

/** Mesure d'audience : rien n'est chargé tant que le visiteur n'a pas accepté */
export function GoogleTagManager() {
  const isAdmin = usePathname().startsWith('/admin')
  const allowed = useSyncExternalStore(subscribeConsent, hasAnalyticsConsent, () => false)
  if (!allowed || isAdmin) return null

  return (
    <Script id="gtm" strategy="afterInteractive">
      {`(function(w,d,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var s=d.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtm.js?id='+i;d.head.appendChild(s);})(window,document,'dataLayer','${GTM_ID}');`}
    </Script>
  )
}
