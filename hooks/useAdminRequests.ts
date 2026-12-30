"use client"

import { useCallback, useEffect, useState } from 'react'
import type { AdminRequest, FollowUpStatus } from '@/lib/follow-up'

const REFRESH_MS = 60_000

export function useAdminRequests() {
  const [data, setData] = useState<AdminRequest[] | null>(null)
  const [error, setError] = useState<string | null>(null)

  const refresh = useCallback(async () => {
    try {
      const res = await fetch('/api/admin/requests')
      if (res.status === 401) {
        window.location.assign('/admin/login')
        return
      }
      if (!res.ok) throw new Error()
      setData((await res.json()).requests)
      setError(null)
    } catch {
      setError('Impossible de charger les demandes. Vérifiez la connexion puis réessayez.')
    }
  }, [])

  // Les nouvelles demandes apparaissent sans recharger la page
  useEffect(() => {
    const load = () => {
      if (document.visibilityState === 'visible') void refresh()
    }
    load()
    const timer = setInterval(load, REFRESH_MS)
    document.addEventListener('visibilitychange', load)
    return () => {
      clearInterval(timer)
      document.removeEventListener('visibilitychange', load)
    }
  }, [refresh])

  const update = async (id: string, change: { status?: FollowUpStatus; note?: string }) => {
    const res = await fetch('/api/admin/requests', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, ...change }),
    })
    if (!res.ok) throw new Error('La modification n’a pas été enregistrée. Réessayez.')
    const { request } = (await res.json()) as { request: AdminRequest }
    setData((prev) => prev?.map((item) => (item.id === id ? request : item)) ?? null)
  }

  const remove = async (id: string) => {
    const res = await fetch(`/api/admin/requests?id=${encodeURIComponent(id)}`, { method: 'DELETE' })
    if (!res.ok) throw new Error('La demande n’a pas été supprimée. Réessayez.')
    setData((prev) => prev?.filter((item) => item.id !== id) ?? null)
  }

  return { data, error, refresh, update, remove }
}

export type AdminRequestsState = ReturnType<typeof useAdminRequests>
