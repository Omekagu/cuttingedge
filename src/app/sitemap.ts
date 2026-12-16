import type { MetadataRoute } from 'next'
import { absoluteUrl } from '@/lib/seo'
import { services } from './services/data'

export const dynamic = 'force-static'

export default function sitemap (): MetadataRoute.Sitemap {
  const paths = [
    '/',
    '/blog/',
    '/quote/',
    '/terms/',
    '/cookie-policy/',
    ...services.map(service => `/services/${service.slug}/`)
  ]

  return paths.map(path => ({
    url: absoluteUrl(path)
  }))
}
