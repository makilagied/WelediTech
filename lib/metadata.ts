import type { Metadata, Viewport } from 'next'
import { getDictionary } from '@/content'
import { localePath, type Locale } from '@/lib/i18n'
import { site } from '@/lib/site'

type PageMetadataInput = { locale: Locale; path: string; title: string; description: string }

/** Title, description, canonical + hreflang alternates and social previews for one page. */
export function pageMetadata({ locale, path, title, description }: PageMetadataInput): Metadata {
  const { meta } = getDictionary(locale)
  const url = localePath(locale, path)
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: { en: localePath('en', path), sw: localePath('sw', path), 'x-default': localePath('en', path) },
    },
    openGraph: {
      type: 'website',
      url,
      siteName: site.name,
      title,
      description,
      images: [{ url: meta.ogImage, width: 1200, height: 630, alt: meta.ogAlt }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [meta.ogImage] },
  }
}

/** Site-wide defaults for a root layout. Pages add their own title, canonical and alternates. */
export function rootMetadata(locale: Locale): Metadata {
  const { meta } = getDictionary(locale)
  return {
    metadataBase: new URL(site.url),
    title: meta.siteTitle,
    description: meta.siteDescription,
    applicationName: site.name,
    authors: [{ name: site.name, url: site.url }],
    creator: site.name,
    publisher: site.name,
    icons: {
      icon: [
        { url: '/icon.svg', type: 'image/svg+xml' },
        { url: '/icon-32x32.png', sizes: '32x32', type: 'image/png' },
      ],
      apple: '/apple-icon.png',
    },
  }
}

export const siteViewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#f8fafc',
}
