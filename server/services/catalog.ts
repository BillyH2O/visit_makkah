import { revalidateTag, unstable_cache } from 'next/cache'
import type { Catalog, CategoryCode } from '@/types/product'
import { getProductsByCategory } from './products'
import { getDepositSettings } from './settings'

const TAG = 'catalog'
const CATEGORIES: CategoryCode[] = ['OFFRE', 'SERVICE', 'SADAQA', 'VISA']

/** Offres en ligne et réglage de l'acompte, gardés en cache pour être déjà dans les pages */
export const getCatalog = unstable_cache(
  async (): Promise<Catalog> => {
    const [deposit, ...products] = await Promise.all([getDepositSettings(), ...CATEGORIES.map((code) => getProductsByCategory(code))])
    return { products: products.flat(), deposit }
  },
  [TAG],
  { tags: [TAG], revalidate: 300 }
)

/** À appeler après chaque modification dans l'administration */
export const refreshCatalog = () => revalidateTag(TAG, { expire: 0 })
