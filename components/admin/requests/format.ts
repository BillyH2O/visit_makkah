import type { AdminRequest } from '@/lib/follow-up'

export const timeZone = 'Europe/Paris'

export const formatDay = (iso: string) =>
  new Date(iso).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric', timeZone })

export const formatMoment = (iso: string) =>
  new Date(iso).toLocaleString('fr-FR', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', timeZone })

export const formatAmount = (cents: number, currency = 'eur') =>
  (cents / 100).toLocaleString('fr-FR', {
    style: 'currency',
    currency: currency.toUpperCase(),
    minimumFractionDigits: cents % 100 ? 2 : 0,
  })

export const requestAmount = (request: AdminRequest) =>
  request.amount > 0 ? formatAmount(request.amount, request.currency) : 'Sur devis'

export const requestName = (request: AdminRequest) => request.name || request.email || 'Client sans nom'
