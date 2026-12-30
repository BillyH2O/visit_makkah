"use client"

import { useState } from 'react'
import { Search } from 'lucide-react'
import AdminHeader from '@/components/admin/common/AdminHeader'
import { FOLLOW_UP_STATUSES, type AdminRequest, type FollowUpStatus } from '@/lib/follow-up'
import { cn } from '@/lib/utils'
import RequestRow from './RequestRow'

type Props = { requests: AdminRequest[]; onOpen: (id: string) => void }

const normalize = (value: string) => value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')

export default function RequestsAdmin({ requests, onOpen }: Props) {
  const [filter, setFilter] = useState<FollowUpStatus | 'all'>('all')
  const [query, setQuery] = useState('')

  const words = normalize(query).split(/\s+/).filter(Boolean)
  const found = requests.filter((r) => {
    const text = normalize([r.name, r.email, r.phone, r.phone.replace(/\D/g, ''), r.product, r.number].join(' '))
    return words.every((word) => text.includes(word))
  })
  const shown = filter === 'all' ? found : found.filter((r) => r.status === filter)
  const byEmail = new Map<string, number>()
  for (const { email } of requests) byEmail.set(email.toLowerCase(), (byEmail.get(email.toLowerCase()) ?? 0) + 1)

  const filters = [{ value: 'all' as const, label: 'Tous' }, ...FOLLOW_UP_STATUSES]

  return (
    <div>
      <AdminHeader title="Suivi clients" description="Chaque demande du formulaire et chaque paiement en ligne arrive ici." />

      <label className="relative mb-4 block">
        <span className="sr-only">Rechercher un client</span>
        <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" aria-hidden />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Nom, téléphone, e-mail, offre…"
          className="h-11 w-full rounded-lg border border-stone-300 bg-white pl-11 pr-4 text-[15px] outline-none focus:border-primary"
        />
      </label>

      <div className="-mx-4 mb-5 flex gap-2 overflow-x-auto [scrollbar-width:none] px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
        {filters.map(({ value, label }) => (
          <button
            key={value}
            type="button"
            aria-pressed={filter === value}
            onClick={() => setFilter(value)}
            className={cn(
              'flex h-10 shrink-0 items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors',
              filter === value ? 'border-ink bg-ink text-white' : 'border-stone-300 bg-white text-stone-700 hover:border-primary'
            )}
          >
            {label}
            <span className="tabular-nums opacity-70">{value === 'all' ? found.length : found.filter((r) => r.status === value).length}</span>
          </button>
        ))}
      </div>

      {shown.length > 0 ? (
        <div className="divide-y divide-stone-100 overflow-hidden rounded-xl border border-stone-200 bg-white">
          {shown.map((request) => (
            <RequestRow key={request.id} request={request} repeat={request.email ? byEmail.get(request.email.toLowerCase()) : 1} onOpen={onOpen} />
          ))}
        </div>
      ) : (
        <p className="rounded-xl border border-dashed border-stone-300 bg-white px-6 py-12 text-center text-stone-600">
          {requests.length === 0 ? 'Aucune demande pour le moment. La prochaine personne qui remplit le formulaire apparaîtra ici.' : 'Personne ne correspond à cette recherche.'}
        </p>
      )}
    </div>
  )
}
