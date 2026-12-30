"use client"

import { createContext, useContext } from 'react'
import type { Catalog } from '@/types/product'

const CatalogContext = createContext<Catalog | null>(null)

/** null si la base était injoignable : les hooks passent alors par l'API */
export const useCatalog = () => useContext(CatalogContext)

export default function CatalogProvider({ catalog, children }: { catalog: Catalog | null; children: React.ReactNode }) {
  return <CatalogContext.Provider value={catalog}>{children}</CatalogContext.Provider>
}
