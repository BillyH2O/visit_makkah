"use client"
import { useEffect, useMemo, useState } from 'react'
import { useCatalog } from '@/components/layout/CatalogProvider'
import { useI18n } from '@/components/i18n/I18nProvider'
import { localizeProduct } from '@/lib/i18n/product'
import type { ProductDTO } from '@/types/product'

type UseProductsOptions = {
  limit?: number
  isPremium?: boolean
  isHighlight?: boolean
}

export function useProductsByCategory(category: 'OFFRE' | 'SADAQA' | 'VISA' | 'SERVICE', options?: UseProductsOptions) {
  const { limit, isPremium, isHighlight } = options ?? {}
  const catalog = useCatalog()
  const { locale } = useI18n()
  // Déjà dans la page : aucune requête à attendre
  const ready = useMemo(
    () =>
      catalog?.products
        .filter(
          (p) =>
            p.categoryCode === category &&
            (isPremium === undefined || p.isPremium === isPremium) &&
            (isHighlight === undefined || p.isHighlight === isHighlight)
        )
        .slice(0, limit) ?? null,
    [catalog, category, limit, isPremium, isHighlight]
  )
  const hasCatalog = catalog !== null

  const [data, setData] = useState<ProductDTO[] | null>(null)
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    if (hasCatalog) return
    let cancelled = false
    const controller = new AbortController()
    async function run() {
      setLoading(true)
      setError(null)
      try {
        const params = new URLSearchParams()
        params.set('category', category)
        if (limit) params.set('limit', String(limit))
        if (isPremium !== undefined) params.set('isPremium', String(isPremium))
        if (isHighlight !== undefined) params.set('isHighlight', String(isHighlight))
        const res = await fetch(`/api/products?${params.toString()}`, { signal: controller.signal })
        if (!res.ok) throw new Error(`Failed to fetch products (${res.status})`)
        const json = await res.json()
        if (!cancelled) setData((json.products as ProductDTO[]).map((product) => localizeProduct(product, locale)))
      } catch (e) {
        if (!cancelled) setError(e instanceof Error ? e : new Error('Failed to fetch products'))
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    run()
    return () => {
      cancelled = true
      controller.abort()
    }
  }, [hasCatalog, category, limit, isPremium, isHighlight, locale])

  return ready ? { data: ready, loading: false, error: null } : { data, loading, error }
}


