"use client"

import AdminHeader from '@/components/admin/common/AdminHeader'
import type { AdminRequest } from '@/lib/follow-up'
import RequestRow from './requests/RequestRow'
import { formatAmount } from './requests/format'

type Props = { requests: AdminRequest[]; onOpen: (id: string) => void; onSeeAll: () => void }

export default function OverviewAdmin({ requests, onOpen, onSeeAll }: Props) {
  const now = new Date()
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate()).toISOString()
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1).toISOString()

  const fresh = requests.filter((r) => r.status === 'new')
  const upcoming = requests
    .filter((r) => r.date && r.date >= today && (r.status === 'confirmed' || r.status === 'paid'))
    .sort((a, b) => a.date!.localeCompare(b.date!))
  const paidThisMonth = requests.filter((r) => r.payment === 'paid' && r.createdAt >= monthStart)

  const tiles = [
    { label: 'Nouvelles demandes', value: String(fresh.length), strong: true },
    { label: 'Contactés, à relancer', value: String(requests.filter((r) => r.status === 'contacted').length) },
    { label: 'Séjours à venir', value: String(upcoming.length) },
    { label: 'Payé en ligne ce mois-ci', value: formatAmount(paidThisMonth.reduce((sum, r) => sum + r.amount, 0)) },
  ]

  return (
    <div>
      <AdminHeader title="Vue d’ensemble" description={now.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })} />

      <dl className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
        {tiles.map((tile) => (
          <div key={tile.label} className={`flex flex-col-reverse justify-end rounded-xl p-4 sm:p-5 ${tile.strong ? 'bg-ink text-white' : 'border border-stone-200 bg-white text-ink'}`}>
            <dt className={`mt-1 text-sm ${tile.strong ? 'text-white/75' : 'text-stone-600'}`}>{tile.label}</dt>
            <dd className={`font-display text-2xl font-bold sm:text-3xl ${tile.strong ? 'text-primary' : ''}`}>{tile.value}</dd>
          </div>
        ))}
      </dl>

      <RequestList title="À contacter" empty="Tout le monde a été contacté." requests={fresh} onOpen={onOpen} onSeeAll={onSeeAll} />
      <RequestList title="Prochains séjours" empty="Aucun séjour confirmé ou payé à venir." requests={upcoming} onOpen={onOpen} onSeeAll={onSeeAll} />
    </div>
  )
}

function RequestList({ title, empty, requests, onOpen, onSeeAll }: Props & { title: string; empty: string }) {
  return (
    <section className="mt-8">
      <div className="mb-3 flex items-center justify-between gap-4">
        <h2 className="font-display text-lg font-bold text-ink">{title}</h2>
        {requests.length > 5 && (
          <button type="button" onClick={onSeeAll} className="text-sm font-medium text-ink underline underline-offset-4">
            Voir tout ({requests.length})
          </button>
        )}
      </div>
      <div className="divide-y divide-stone-100 overflow-hidden rounded-xl border border-stone-200 bg-white">
        {requests.slice(0, 5).map((request) => <RequestRow key={request.id} request={request} onOpen={onOpen} />)}
        {requests.length === 0 && <p className="px-5 py-8 text-center text-sm text-stone-600">{empty}</p>}
      </div>
    </section>
  )
}
