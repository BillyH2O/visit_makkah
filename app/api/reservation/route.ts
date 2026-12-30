import { randomUUID } from 'node:crypto'
import { NextRequest } from 'next/server'
import type { OrderMetadata } from '@/lib/follow-up'
import { escapeHtml } from '@/lib/html'
import { productTexts } from '@/lib/i18n/product'
import { i18nFor } from '@/lib/i18n/server'
import { sendMail } from '@/lib/mail'
import { calculatePrice } from '@/lib/pricing'
import { prisma } from '@/lib/prisma'
import { MAX_PEOPLE, isTransport, needsDate } from '@/lib/reservation'
import type { CategoryCode } from '@/types/product'

export const runtime = 'nodejs'

const clean = (value: unknown, max = 200) =>
  typeof value === 'string' ? value.replace(/[\r\n]+/g, ' ').trim().slice(0, max) : ''

const toHtml = (intro: string[], rows: [string, string][], outro: string[] = [], dir = 'ltr') => `
  <div dir="${dir}" style="font-family:system-ui,Arial,sans-serif;font-size:14px;line-height:1.5">
    ${intro.map((line) => `<p>${escapeHtml(line)}</p>`).join('')}
    <table style="border-collapse:collapse">
      ${rows.map(([label, value]) => `<tr><td style="padding:4px 0;padding-inline-end:16px"><strong>${escapeHtml(label)}</strong></td><td style="padding:4px 0">${escapeHtml(value)}</td></tr>`).join('')}
    </table>
    ${outro.map((line) => `<p>${escapeHtml(line)}</p>`).join('')}
  </div>`

const toText = (intro: string[], rows: [string, string][], outro: string[] = []) =>
  [...intro, '', ...rows.map(([label, value]) => `${label} : ${value}`), '', ...outro].join('\n')

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json().catch(() => null)) as Record<string, unknown> | null
    const productId = clean(body?.productId)
    const name = clean(body?.name)
    const phone = clean(body?.phone, 40)
    const email = clean(body?.email)
    const date = clean(body?.date, 10)
    const people = Number(body?.peopleCount)
    // Langue du client, pour son e-mail ; ceux de l'équipe restent en français
    const { locale, dir, t, money, date: formatDay } = i18nFor(body?.locale)

    if (
      !productId || !name || phone.replace(/\D/g, '').length < 8 ||
      !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email) ||
      !Number.isInteger(people) || people < 1 || people > MAX_PEOPLE ||
      body?.accepted !== true
    ) {
      return Response.json({ error: 'Formulaire incomplet' }, { status: 400 })
    }

    const product = await prisma.product.findUnique({
      where: { id: productId },
      include: {
        category: true,
        prices: { where: { active: true }, orderBy: [{ isDefault: 'desc' }, { createdAt: 'asc' }], take: 1 },
        pricePeriods: { where: { isActive: true }, orderBy: { startDate: 'asc' } },
      },
    })
    const categoryCode = product?.category.code as CategoryCode | undefined
    // La sadaqa se paie directement, sans formulaire
    if (!product?.active || !categoryCode || categoryCode === 'SADAQA') {
      return Response.json({ error: 'Formule introuvable' }, { status: 404 })
    }

    const day = /^\d{4}-\d{2}-\d{2}$/.test(date) ? new Date(`${date}T12:00:00Z`) : null
    const validDay = day && !Number.isNaN(day.getTime()) ? day : null
    if (needsDate(categoryCode) && !validDay) {
      return Response.json({ error: 'Date manquante' }, { status: 400 })
    }

    const period = validDay && product.pricePeriods.find((p) => {
      const start = new Date(p.startDate)
      const end = new Date(p.endDate)
      start.setHours(0, 0, 0, 0)
      end.setHours(23, 59, 59, 999)
      return validDay >= start && validDay <= end
    })
    const metadata = product.metadata as { includedPeople?: number | null; extraPerPersonCents?: number | null } | null
    const unitAmount = period ? period.unitAmount : product.prices[0]?.unitAmount
    const price = calculatePrice(
      unitAmount != null ? unitAmount / 100 : null,
      people,
      metadata?.includedPeople ?? 0,
      (period ? period.extraPerPersonCents : null) ?? metadata?.extraPerPersonCents ?? 0
    )

    const byVehicle = isTransport({ name: product.name, categoryCode })
    const totalCents = price != null ? Math.round(price) * 100 : 0
    const currency = product.prices[0]?.currency ?? 'eur'

    // Enregistre la demande dans le suivi clients du dashboard
    let saved = false
    try {
      const now = new Date()
      await prisma.order.create({
        data: {
          orderNumber: `DEM-${now.toISOString().slice(0, 10).replace(/-/g, '')}-${randomUUID().slice(0, 6).toUpperCase()}`,
          email,
          customerPhone: phone,
          currency,
          totalAmount: totalCents,
          reservationDate: needsDate(categoryCode) ? validDay : null,
          metadata: {
            source: 'form',
            locale,
            name,
            peopleCount: people,
            unit: byVehicle ? 'Véhicules' : 'Personnes',
            followUp: { status: 'new', history: [{ status: 'new', at: now.toISOString() }], notes: [] },
          } satisfies OrderMetadata,
          items: {
            create: { name: product.detailTitle || product.name, unitAmount: totalCents, currency, productId: product.id },
          },
        },
      })
      saved = true
    } catch (e) {
      console.error('[reservation] save error:', e)
    }

    const rows: [string, string][] = [['Formule', product.detailTitle || product.name]]
    if (needsDate(categoryCode) && validDay) {
      rows.push(['Date souhaitée', validDay.toLocaleDateString('fr-FR', { dateStyle: 'full', timeZone: 'UTC' })])
    }
    rows.push(
      [byVehicle ? 'Nombre de véhicules' : 'Nombre de personnes', String(people)],
      ['Montant total', price != null ? `${Math.round(price)} €` : 'Sur devis'],
      ['Nom', name],
      ['WhatsApp', phone],
      ['E-mail', email]
    )

    const adminIntro = ['Nouvelle demande de réservation reçue sur le site. Aucun paiement n’a été fait avec ce formulaire.']
    const adminMail = sendMail({
      to: process.env.ADMIN_EMAIL || 'visitmakkah@visit-makkah.fr',
      subject: `[Réservation] ${product.detailTitle || product.name} – ${name}`,
      html: toHtml(adminIntro, rows),
      text: toText(adminIntro, rows),
      replyTo: email,
    })
    try {
      await adminMail
    } catch (e) {
      // Sans e-mail, la demande reste visible dans le dashboard ; sans les deux, le client doit la renvoyer
      if (!saved) throw e
    }

    // La demande est déjà arrivée : un accusé de réception en échec ne doit pas la faire renvoyer
    try {
      const intro = [
        t('Bonjour {name},', { name }),
        t('Nous avons bien reçu votre demande de réservation. Nous vous répondrons rapidement par WhatsApp ou par e-mail.'),
      ]
      const outro = [t('Cordialement,'), 'Visit Makkah']
      const translated: Record<string, string> = {
        Formule: productTexts(product.metadata, locale).title || t(product.detailTitle || product.name),
        'Date souhaitée': validDay ? formatDay(validDay, { dateStyle: 'full', timeZone: 'UTC' }) : '',
        'Montant total': price != null ? money(Math.round(price)) : t('Sur devis'),
      }
      const customerRows = rows.map(([label, value]): [string, string] => [t(label === 'Nom' ? 'Nom complet' : label), translated[label] ?? value])
      await sendMail({
        to: email,
        subject: t('Votre demande de réservation – Visit Makkah'),
        html: toHtml(intro, customerRows, outro, dir),
        text: toText(intro, customerRows, outro),
      })
    } catch {}

    return Response.json({ ok: true })
  } catch (e) {
    console.error('[reservation] error:', e)
    return Response.json({ error: 'Erreur serveur' }, { status: 500 })
  }
}
