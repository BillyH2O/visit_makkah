import { revalidateTag, unstable_cache } from 'next/cache'
import { DEFAULT_LOCALE, type Locale } from '@/lib/i18n/config'
import { localizeProduct } from '@/lib/i18n/product'
import type { Catalog, CategoryCode } from '@/types/product'
import { getProductsByCategory } from './products'
import { getDepositSettings } from './settings'

const TAG = 'catalog'
const CATEGORIES: CategoryCode[] = ['OFFRE', 'SERVICE', 'SADAQA', 'VISA']

/** Offres en ligne et réglage de l'acompte, gardés en cache pour être déjà dans les pages */
const getRawCatalog = unstable_cache(
  async (): Promise<Catalog> => {
    const [deposit, ...products] = await Promise.all([getDepositSettings(), ...CATEGORIES.map((code) => getProductsByCategory(code))])
    return { products: products.flat(), deposit }
  },
  [TAG],
  { tags: [TAG], revalidate: 300 }
)

/** Le catalogue, avec les traductions écrites dans l'administration */
export async function getCatalog(locale: Locale = DEFAULT_LOCALE): Promise<Catalog> {
  const { products, deposit } = await getRawCatalog()
  return { products: products.map((product) => localizeProduct(product, locale)), deposit }
}

/** À appeler après chaque modification dans l'administration */
export const refreshCatalog = () => revalidateTag(TAG, { expire: 0 })
