'use client'

import { useEffect } from 'react'
import { CONSENT_STORAGE_KEY, CONSENT_VERSION, MAX_AGE_DAYS, hasAnalyticsConsent, subscribeConsent } from '@/lib/cookies/consent'

const GTM_ID = 'GTM-TTZ9MNKW'

// L'ordre compte : le refus par défaut doit être connu de Google avant que son script démarre
const SNIPPET = `window.dataLayer=window.dataLayer||[];
function gtag(){dataLayer.push(arguments);}
gtag('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
try{var c=JSON.parse(localStorage.getItem('${CONSENT_STORAGE_KEY}'));
if(c&&c.version===${CONSENT_VERSION}&&c.analytics===true&&Date.now()-Date.parse(c.decidedAt)<${MAX_AGE_DAYS * 86_400_000})gtag('consent','update',{analytics_storage:'granted'});}catch(e){}
gtag('js',new Date());
(function(d){var s=d.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtm.js?id=${GTM_ID}';d.head.appendChild(s);})(document);`

type GtagWindow = Window & { gtag?: (...args: unknown[]) => void }

/** Tag Google, présent sur chaque page du site. Aucun cookie de mesure tant que le visiteur n'a pas accepté */
export function GoogleTagManager() {
  useEffect(
    () =>
      subscribeConsent(() => {
        const analytics_storage = hasAnalyticsConsent() ? 'granted' : 'denied'
        ;(window as GtagWindow).gtag?.('consent', 'update', { analytics_storage })
      }),
    []
  )
  return <script id="gtm" dangerouslySetInnerHTML={{ __html: SNIPPET }} />
}
