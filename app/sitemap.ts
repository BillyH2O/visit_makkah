import type { MetadataRoute } from 'next'
import { FEATURED_SADAQA } from '@/data/features/sadaqa/content'
import { COMPANY, LEGAL_PATHS } from '@/lib/legal/company'
import { SERVICE_TYPES, serviceHref } from '@/lib/services'
import { getCatalog } from '@/server/services/catalog'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const catalog = await getCatalog().catch(() => null)
  const sadaqas = (catalog?.products ?? [])
    .filter((product) => product.categoryCode === 'SADAQA' && product.slug !== FEATURED_SADAQA)
    .map((product) => `/sadaqa/${product.slug}`)

  const pages: [string, number][] = [
    ['', 1],
    ['/formules', 0.9],
    ['/services', 0.9],
    ...SERVICE_TYPES.map(({ value }): [string, number] => [serviceHref(value), 0.8]),
    ['/visa', 0.9],
    ['/sadaqa', 0.8],
    ...sadaqas.map((path): [string, number] => [path, 0.7]),
    ['/avis', 0.6],
    ['/contact', 0.6],
    ...Object.values(LEGAL_PATHS).map((path): [string, number] => [path, 0.1]),
  ]
  return pages.map(([path, priority]) => ({ url: `${COMPANY.siteUrl}${path}`, priority }))
}
