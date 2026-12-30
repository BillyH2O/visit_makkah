import type { Locale } from '@/lib/i18n/config'
import { productTexts } from '@/lib/i18n/product'
import { prisma } from '@/lib/prisma'

export type CheckoutSummary = {
  paid: boolean
  number: string
  product: string
  category: string | null
  people: number | null
  unit: string
  date: string | null
  paidCents: number
  /** Reste à payer sur place ; 0 quand tout est réglé */
  remainingCents: number
}

/** Récapitulatif d'un paiement, retrouvé avec l'identifiant de session que Stripe met dans l'adresse */
export async function getCheckoutSummary(sessionId: string, locale: Locale): Promise<CheckoutSummary | null> {
  if (!/^cs_[A-Za-z0-9_]{10,200}$/.test(sessionId)) return null
  try {
    const order = await prisma.order.findUnique({
      where: { stripeCheckoutSessionId: sessionId },
      include: { items: { include: { product: { include: { category: true } } }, orderBy: { id: 'asc' } } },
    })
    const item = order?.items.find(({ product }) => product)
    if (!order || !item) return null

    // La commande passe « payée » quand Stripe prévient le site, parfois après le retour du client
    let paid = order.status === 'PAID'
    let depositFactor = 1
    try {
      const { stripe } = await import('@/lib/stripe')
      const session = await stripe.checkout.sessions.retrieve(sessionId)
      paid ||= session.payment_status === 'paid'
      const factor = Number(session.metadata?.depositFactor)
      if (factor > 0 && factor < 1) depositFactor = factor
    } catch (e) {
      console.error('[checkout] stripe session error:', e)
    }

    const metadata = order.metadata as { peopleCount?: number; unit?: string } | null
    return {
      paid,
      number: order.orderNumber,
      product: productTexts(item.product?.metadata, locale).title || item.product?.detailTitle || item.name,
      category: item.product?.category.code ?? null,
      people: metadata?.peopleCount ?? null,
      unit: metadata?.unit ?? 'Personnes',
      date: order.reservationDate?.toISOString() ?? null,
      paidCents: order.totalAmount,
      remainingCents: Math.round(order.totalAmount / depositFactor / 100) * 100 - order.totalAmount,
    }
  } catch (e) {
    console.error('[checkout] summary error:', e)
    return null
  }
}
