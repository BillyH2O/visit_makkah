"use client"

import { useState } from 'react'
import { Mail, Phone, Trash2 } from 'lucide-react'
import { Sheet, SheetContent, SheetDescription, SheetTitle } from '@/components/ui/sheet'
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon'
import type { AdminRequestsState } from '@/hooks/useAdminRequests'
import { FOLLOW_UP_STATUSES, followUpLabel, whatsappNumber, type AdminRequest, type FollowUpStatus } from '@/lib/follow-up'
import { cn } from '@/lib/utils'
import StatusBadge from './StatusBadge'
import { formatDay, formatMoment, requestAmount, requestName } from './format'

type Props = {
  request: AdminRequest | undefined
  others: AdminRequest[]
  onOpen: (id: string) => void
  onClose: () => void
  update: AdminRequestsState['update']
  remove: AdminRequestsState['remove']
}

export default function RequestPanel({ request, onClose, ...props }: Props) {
  return (
    <Sheet open={!!request} onOpenChange={(open) => !open && onClose()}>
      <SheetContent className="w-full overflow-y-auto bg-white p-0 sm:max-w-lg">
        {request && <Details key={request.id} request={request} onClose={onClose} {...props} />}
      </SheetContent>
    </Sheet>
  )
}

const contactClass =
  'flex h-11 items-center justify-center gap-2 rounded-lg border border-stone-300 text-sm font-medium text-ink transition-colors hover:border-primary hover:bg-stone-50'

function Details({ request, others, onOpen, onClose, update, remove }: Omit<Props, 'request'> & { request: AdminRequest }) {
  const [note, setNote] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const run = async (action: () => Promise<void>) => {
    setBusy(true)
    setError(null)
    try {
      await action()
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Une erreur est survenue. Réessayez.')
    } finally {
      setBusy(false)
    }
  }

  const changeStatus = (status: FollowUpStatus) => run(() => update(request.id, { status }))
  const addNote = (e: React.FormEvent) => {
    e.preventDefault()
    if (!note.trim()) return
    void run(async () => {
      await update(request.id, { note })
      setNote('')
    })
  }
  const deleteRequest = () => {
    if (!confirm(`Supprimer définitivement la demande de ${requestName(request)} ?`)) return
    void run(async () => {
      await remove(request.id)
      onClose()
    })
  }

  const message = encodeURIComponent(`Bonjour ${request.name}, c’est Visit Makkah. Nous vous contactons au sujet de : ${request.product}.`)
  const rows: [string, string][] = [['Offre', request.product]]
  if (request.date) rows.push(['Date souhaitée', formatDay(request.date)])
  if (request.people != null) rows.push([request.unit, String(request.people)])
  if (request.dedication) rows.push(['Au nom de', request.dedication])
  rows.push([request.source === 'form' ? 'Montant total' : 'Payé en ligne', requestAmount(request)])
  if (request.payment === 'refunded') rows.push(['Paiement', 'Remboursé'])
  if (request.phone) rows.push(['Téléphone', request.phone])
  if (request.email) rows.push(['E-mail', request.email])
  rows.push(['Origine', request.source === 'form' ? 'Formulaire' : 'Paiement en ligne'], ['Référence', request.number])

  return (
    <div className="font-body">
      <div className="border-b border-stone-200 bg-[#F7F5F1] px-6 pb-5 pt-6">
        <StatusBadge status={request.status} />
        <SheetTitle className="mt-3 pr-8 font-display text-xl font-bold text-ink">{requestName(request)}</SheetTitle>
        <SheetDescription className="mt-1 text-sm text-stone-600">Reçu le {formatMoment(request.createdAt)}</SheetDescription>
        <div className="mt-4 grid grid-cols-2 gap-2">
          {request.phone && (
            <>
              <a href={`https://wa.me/${whatsappNumber(request.phone)}?text=${message}`} target="_blank" rel="noopener noreferrer" className={cn(contactClass, 'col-span-2 bg-white')}>
                <WhatsAppIcon className="h-5 w-5 text-[#25D366]" /> WhatsApp
              </a>
              <a href={`tel:${request.phone.replace(/[^\d+]/g, '')}`} className={cn(contactClass, 'bg-white')}>
                <Phone className="h-4 w-4" aria-hidden /> Appeler
              </a>
            </>
          )}
          {request.email && (
            <a href={`mailto:${request.email}`} className={cn(contactClass, 'bg-white')}>
              <Mail className="h-4 w-4" aria-hidden /> E-mail
            </a>
          )}
        </div>
      </div>

      <div className="space-y-8 px-6 py-6">
        {error && <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-800">{error}</p>}

        <section>
          <h3 className="mb-3 text-sm font-semibold text-ink">Où en est cette personne ?</h3>
          <div className="grid grid-cols-3 gap-2">
            {FOLLOW_UP_STATUSES.map((status) => {
              const active = status.value === request.status
              return (
                <button
                  key={status.value}
                  type="button"
                  aria-pressed={active}
                  disabled={busy || active}
                  onClick={() => changeStatus(status.value)}
                  className={cn(
                    'h-10 rounded-lg border text-sm font-medium transition-colors',
                    active ? cn(status.className, 'border-transparent') : 'border-stone-300 text-stone-700 hover:border-primary hover:bg-stone-50 disabled:opacity-60'
                  )}
                >
                  {status.label}
                </button>
              )
            })}
          </div>
        </section>

        <section>
          <h3 className="mb-2 text-sm font-semibold text-ink">Demande</h3>
          <dl className="divide-y divide-stone-100 text-sm">
            {rows.map(([label, value]) => (
              <div key={label} className="flex justify-between gap-6 py-2.5">
                <dt className="shrink-0 text-stone-500">{label}</dt>
                <dd className="min-w-0 break-words text-right font-medium text-ink">{value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section>
          <h3 className="mb-3 text-sm font-semibold text-ink">Notes</h3>
          {request.notes.length > 0 && (
            <ul className="mb-3 space-y-2">
              {[...request.notes].reverse().map((item) => (
                <li key={item.at} className="rounded-lg bg-[#F7F5F1] px-4 py-3 text-sm text-ink">
                  <p className="whitespace-pre-wrap break-words">{item.text}</p>
                  <p className="mt-1 text-xs text-stone-500">{formatMoment(item.at)}</p>
                </li>
              ))}
            </ul>
          )}
          <form onSubmit={addNote} className="space-y-2">
            <label htmlFor="request-note" className="sr-only">Nouvelle note</label>
            <textarea
              id="request-note"
              rows={2}
              maxLength={2000}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Ex : rappeler jeudi, arrive par Jeddah…"
              className="w-full rounded-lg border border-stone-300 px-4 py-3 text-sm outline-none focus:border-primary"
            />
            <button type="submit" disabled={busy || !note.trim()} className="h-10 rounded-lg bg-ink px-5 text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-40">
              Ajouter la note
            </button>
          </form>
        </section>

        {request.history.length > 0 && (
          <section>
            <h3 className="mb-3 text-sm font-semibold text-ink">Historique</h3>
            <ol className="space-y-3 border-l-2 border-stone-200 pl-4 text-sm">
              {[...request.history].reverse().map((item) => (
                <li key={item.at} className="flex justify-between gap-4">
                  <span className="font-medium text-ink">{followUpLabel(item.status)}</span>
                  <span className="text-stone-500">{formatMoment(item.at)}</span>
                </li>
              ))}
            </ol>
          </section>
        )}

        {others.length > 0 && (
          <section>
            <h3 className="mb-3 text-sm font-semibold text-ink">Autres demandes de cette personne</h3>
            <ul className="space-y-2">
              {others.map((other) => (
                <li key={other.id}>
                  <button type="button" onClick={() => onOpen(other.id)} className="flex w-full items-center justify-between gap-3 rounded-lg border border-stone-200 px-4 py-3 text-left text-sm hover:border-primary">
                    <span className="min-w-0">
                      <span className="block truncate font-medium text-ink">{other.product}</span>
                      <span className="text-xs text-stone-500">{formatMoment(other.createdAt)}</span>
                    </span>
                    <StatusBadge status={other.status} />
                  </button>
                </li>
              ))}
            </ul>
          </section>
        )}

        {request.source === 'form' && request.payment === 'none' && (
          <button type="button" disabled={busy} onClick={deleteRequest} className="inline-flex items-center gap-2 text-sm font-medium text-red-700 hover:underline disabled:opacity-50">
            <Trash2 className="h-4 w-4" aria-hidden /> Supprimer cette demande
          </button>
        )}
      </div>
    </div>
  )
}
