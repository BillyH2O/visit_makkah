"use client"

import { useEffect, useState } from 'react'
import { useCatalog } from '@/components/layout/CatalogProvider'

export function useDepositSettings() {
  const deposit = useCatalog()?.deposit
  const hasDeposit = deposit !== undefined
  const [depositEnabled, setDepositEnabled] = useState<boolean>(true)
  const [depositPercent, setDepositPercent] = useState<number>(20)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (hasDeposit) return
    let cancelled = false
    async function fetchSettings() {
      try {
        const res = await fetch('/api/settings/deposit')
        if (!cancelled && res.ok) {
          const json = await res.json() as { depositEnabled: boolean; depositPercent: number }
          setDepositEnabled(json.depositEnabled)
          setDepositPercent(json.depositPercent)
        }
      } catch {
        // En cas d'erreur, on garde les valeurs par défaut
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }
    fetchSettings()
    return () => {
      cancelled = true
    }
  }, [hasDeposit])

  if (deposit) return { ...deposit, loading: false }

  return {
    depositEnabled,
    depositPercent,
    loading,
  }
}

