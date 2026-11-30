import type { MetadataRoute } from 'next'
import { serviceSlugs } from '@/content'
import { localePath, locales } from '@/lib/i18n'
import { absoluteUrl } from '@/lib/site'

const paths = ['/', '/about', '/contact', '/privacy', ...serviceSlugs.map((slug) => `/services/${slug}`)]

// Every page in both languages, each listing its translations for search engines.
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()
  return paths.flatMap((path) =>
    locales.map((locale) => ({
      url: absoluteUrl(localePath(locale, path)),
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: path === '/' ? 1 : 0.7,
      alternates: {
        languages: Object.fromEntries(locales.map((other) => [other, absoluteUrl(localePath(other, path))])),
      },
    })),
  )
}
