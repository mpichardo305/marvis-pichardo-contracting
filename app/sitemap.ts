import type { MetadataRoute } from 'next'
import { services } from '@/lib/services'
import { hubs } from '@/lib/hubs'

const SITE_URL = 'https://www.cleverbuildersflorida.com'

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  return [
    { url: SITE_URL, lastModified: now, changeFrequency: 'monthly', priority: 1 },
    // Category hubs sit between the homepage and the service pages.
    ...hubs.map((h) => ({
      url: `${SITE_URL}/${h.slug}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    })),
    { url: `${SITE_URL}/bonita-springs`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.7 },
    { url: `${SITE_URL}/services`, lastModified: now, changeFrequency: 'monthly' as const, priority: 0.7 },
    ...services.map((s) => ({
      url: `${SITE_URL}/services/${s.slug}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
  ]
}
