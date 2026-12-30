import type { Prisma } from '@prisma/client'
import { NextRequest } from 'next/server'
import { isFollowUpStatus, type AdminRequest, type OrderMetadata } from '@/lib/follow-up'
import { prisma } from '@/lib/prisma'
import { dedicationText, parseSadaqaDetails } from '@/lib/sadaqa'

export const dynamic = 'force-dynamic'

const include = { items: { orderBy: { createdAt: 'asc' } }, customer: true } satisfies Prisma.OrderInclude
type OrderRow = Prisma.OrderGetPayload<{ include: typeof include }>

const FROM_FORM: Prisma.OrderWhereInput = { metadata: { path: ['source'], equals: 'form' } }
// Un paiement commencé puis abandonné n'a pas de contact : il n'entre pas dans le suivi
const TRACKED: Prisma.OrderWhereInput = { OR: [FROM_FORM, { status: { in: ['PAID', 'REFUNDED'] } }] }

const readMetadata = (order: { metadata: Prisma.JsonValue }) => (order.metadata ?? {}) as OrderMetadata

function toRequest(order: OrderRow): AdminRequest {
  const metadata = readMetadata(order)
  const sadaqa = parseSadaqaDetails(metadata.sadaqa)
  const fullName = [order.customerFirstName, order.customerLastName].filter(Boolean).join(' ')
  return {
    id: order.id,
    number: order.orderNumber,
    source: metadata.source === 'form' ? 'form' : 'online',
    payment: order.status === 'PAID' ? 'paid' : order.status === 'REFUNDED' ? 'refunded' : 'none',
    name: metadata.name || sadaqa?.name || fullName || order.customer?.name || '',
    email: order.email,
    phone: order.customerPhone || sadaqa?.phone || order.customer?.phone || '',
    product: order.items[0]?.name ?? '',
    dedication: sadaqa ? dedicationText(sadaqa) : '',
    people: metadata.peopleCount ?? null,
    unit: metadata.unit ?? 'Personnes',
    amount: order.totalAmount,
    currency: order.currency,
    date: order.reservationDate?.toISOString() ?? null,
    createdAt: order.createdAt.toISOString(),
    status: metadata.followUp?.status ?? (order.status === 'PAID' ? 'paid' : order.status === 'REFUNDED' ? 'cancelled' : 'new'),
    history: metadata.followUp?.history ?? [],
    notes: metadata.followUp?.notes ?? [],
  }
}

export async function GET() {
  try {
    // ponytail: les 5000 plus récentes, triées, filtrées et paginées dans le navigateur ; paginer ici si ça ne suffit plus
    const orders = await prisma.order.findMany({ where: TRACKED, orderBy: { createdAt: 'desc' }, take: 5000, include })
    return Response.json({ requests: orders.map(toRequest) })
  } catch (e) {
    console.error('[admin/requests] GET error:', e)
    return new Response('Server error', { status: 500 })
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const body = (await req.json().catch(() => null)) as Record<string, unknown> | null
    const id = typeof body?.id === 'string' ? body.id : ''
    const status = isFollowUpStatus(body?.status) ? body.status : null
    const note = typeof body?.note === 'string' ? body.note.trim().slice(0, 2000) : ''
    if (!id || (!status && !note)) {
      return new Response('Missing id, status or note', { status: 400 })
    }

    // Relit et réessaie si la fiche a changé entre-temps, pour ne perdre aucune note
    for (let attempt = 0; attempt < 3; attempt++) {
      const order = await prisma.order.findFirst({ where: { id, ...TRACKED }, include })
      if (!order) return new Response('Not found', { status: 404 })

      const at = new Date().toISOString()
      const metadata = readMetadata(order)
      const { history = [], notes = [] } = metadata.followUp ?? {}
      const current = toRequest(order).status
      const next = {
        ...metadata,
        followUp: {
          status: status ?? current,
          history: status && status !== current ? [...history, { status, at }] : history,
          notes: note ? [...notes, { text: note, at }] : notes,
        },
      }
      const { count } = await prisma.order.updateMany({
        where: { id, updatedAt: order.updatedAt },
        data: { metadata: next as Prisma.InputJsonValue },
      })
      if (count) {
        return Response.json({ request: toRequest({ ...order, metadata: next as Prisma.JsonObject }) })
      }
    }
    return new Response('Conflict', { status: 409 })
  } catch (e) {
    console.error('[admin/requests] PATCH error:', e)
    return new Response('Server error', { status: 500 })
  }
}

/** Seules les demandes du formulaire se suppriment : un paiement doit rester dans les comptes */
export async function DELETE(req: NextRequest) {
  try {
    const id = req.nextUrl.searchParams.get('id')
    if (!id) return new Response('Missing id', { status: 400 })
    const { count } = await prisma.order.deleteMany({ where: { id, status: 'PENDING', ...FROM_FORM } })
    return count ? Response.json({ ok: true }) : new Response('Not found', { status: 404 })
  } catch (e) {
    console.error('[admin/requests] DELETE error:', e)
    return new Response('Server error', { status: 500 })
  }
}
