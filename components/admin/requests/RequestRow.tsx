"use client"

import { CalendarDays, Users } from 'lucide-react'
import type { AdminRequest } from '@/lib/follow-up'
import StatusBadge from './StatusBadge'
import { formatDay, formatMoment, requestAmount, requestName } from './format'

type Props = { request: AdminRequest; repeat?: number; onOpen: (id: string) => void }

export default function RequestRow({ request, repeat = 1, onOpen }: Props) {
  return (
    <button
      type="button"
      onClick={() => onOpen(request.id)}
      className="grid w-full grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 px-4 py-4 text-left transition-colors hover:bg-stone-50 focus-visible:bg-stone-50 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary sm:px-5 xl:grid-cols-[1.3fr_1.5fr_1fr_6rem_6rem]"
    >
      <span className="min-w-0">
        <span className="flex items-center gap-2">
          <span className="truncate font-semibold text-ink">{requestName(request)}</span>
          {repeat > 1 && <span className="shrink-0 rounded-full bg-stone-100 px-2 py-0.5 text-xs text-stone-600">{repeat} demandes</span>}
        </span>
        <span className="block truncate text-xs text-stone-500">Reçu le {formatMoment(request.createdAt)}</span>
      </span>
      <StatusBadge status={request.status} className="justify-self-end xl:order-last" />
      <span className="col-span-2 min-w-0 truncate text-sm text-stone-700 xl:col-span-1">{request.product}</span>
      <span className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-stone-600">
        {request.date && (
          <span className="inline-flex items-center gap-1.5">
            <CalendarDays className="h-4 w-4 text-primary" aria-hidden /> {formatDay(request.date)}
          </span>
        )}
        {request.people != null && (
          <span className="inline-flex items-center gap-1.5" title={request.unit}>
            <Users className="h-4 w-4 text-primary" aria-hidden /> {request.people}
            <span className="sr-only">{request.unit}</span>
          </span>
        )}
      </span>
      <span className="justify-self-end text-sm font-semibold text-ink">{requestAmount(request)}</span>
    </button>
  )
}
