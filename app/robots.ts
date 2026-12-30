import type { MetadataRoute } from 'next'
import { COMPANY } from '@/lib/legal/company'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/admin', '/api/'] },
    sitemap: `${COMPANY.siteUrl}/sitemap.xml`,
  }
}
