import Stripe from 'stripe'
import type { Locale } from '@/lib/i18n/config'

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error('STRIPE_SECRET_KEY is not set in environment variables')
}

// Client Stripe côté serveur (pour les API routes)
export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: '2025-10-29.clover',
})

/**
 * Ouvre la page de paiement dans la langue du client. Stripe accepte la demande en arabe, mais sa page
 * restait dans la langue du navigateur (essai du 30/12/2026). S'il la refuse un jour, on passe en « auto ».
 */
export async function createCheckoutSession(params: Omit<Stripe.Checkout.SessionCreateParams, 'locale'>, locale: Locale) {
  const create = (language: string) =>
    stripe.checkout.sessions.create({ ...params, locale: language as Stripe.Checkout.SessionCreateParams.Locale })
  try {
    return await create(locale)
  } catch (error) {
    const refused = error instanceof Stripe.errors.StripeInvalidRequestError && error.param === 'locale'
    if (!refused) throw error
    console.warn(`[stripe] langue refusée : ${locale}`)
    return create('auto')
  }
}

