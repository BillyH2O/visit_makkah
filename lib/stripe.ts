import Stripe from 'stripe'
import type { Locale } from '@/lib/i18n/config'

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error('STRIPE_SECRET_KEY is not set in environment variables')
}

// Client Stripe côté serveur (pour les API routes)
export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: '2025-10-29.clover',
})

/** Noir et beige du site. Stripe télécharge les images : elles doivent être sur une adresse publique */
const branding = (siteUrl: string): Stripe.Checkout.SessionCreateParams.BrandingSettings => ({
  display_name: 'Visit Makkah',
  background_color: '#0B0B0B',
  button_color: '#AE9A71',
  border_style: 'rounded',
  ...(siteUrl.startsWith('https://') && {
    logo: { type: 'url', url: `${siteUrl}/images/logo_paiement.png` },
    icon: { type: 'url', url: `${siteUrl}/images/logo_icon.png` },
  }),
})

type Params = Omit<Stripe.Checkout.SessionCreateParams, 'locale' | 'branding_settings'>

/**
 * Ouvre la page de paiement dans la langue du client, aux couleurs du site. Stripe accepte la demande en arabe,
 * mais sa page restait dans la langue du navigateur (essai du 30/12/2026).
 * La langue et les couleurs ne doivent jamais bloquer un paiement : si Stripe en refuse une, on continue sans elle.
 */
export async function createCheckoutSession(params: Params, locale: Locale, siteUrl: string) {
  let options: Partial<Stripe.Checkout.SessionCreateParams> = {
    locale: locale as Stripe.Checkout.SessionCreateParams.Locale,
    branding_settings: branding(siteUrl),
  }
  for (;;) {
    try {
      return await stripe.checkout.sessions.create({ ...params, ...options })
    } catch (error) {
      const param = error instanceof Stripe.errors.StripeInvalidRequestError ? error.param ?? '' : ''
      const key = (['locale', 'branding_settings'] as const).find((name) => param.startsWith(name) && options[name])
      if (!key) throw error
      console.warn(`[stripe] ${param} refusé`)
      const { [key]: refused, ...rest } = options
      const hadImages = key === 'branding_settings' && typeof refused === 'object' && 'logo' in refused
      options = hadImages ? { ...rest, branding_settings: branding('') } : rest
    }
  }
}
