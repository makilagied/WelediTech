import { getDictionary, serviceGroups, type ServiceSlug } from '@/content'
import { localePath, type Locale } from '@/lib/i18n'
import { absoluteUrl, site } from '@/lib/site'

const organizationId = `${site.url}/#organization`

/** schema.org Organization, rendered on every page. Optional facts appear once set in lib/site.ts. */
export function organizationJsonLd(locale: Locale) {
  const dict = getDictionary(locale)
  const { meta } = dict
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': organizationId,
    name: site.name,
    url: site.url,
    logo: absoluteUrl('/logo-512.png'),
    image: absoluteUrl(meta.ogImage),
    description: meta.siteDescription,
    email: site.email,
    areaServed: { '@type': 'Country', name: site.areaServed },
    knowsLanguage: ['en', 'sw'],
    ...(site.phone ? { telephone: site.phone } : {}),
    ...(site.address
      ? {
          address: {
            '@type': 'PostalAddress',
            streetAddress: site.address.street,
            addressLocality: site.address.city,
            addressCountry: site.address.country,
          },
        }
      : {}),
    ...(site.socials.length ? { sameAs: site.socials.map((social) => social.href) } : {}),
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      email: site.email,
      availableLanguage: ['English', 'Swahili'],
      ...(site.phone ? { telephone: site.phone } : {}),
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: dict.common.nav.services,
      itemListElement: serviceGroups.map((group) => ({
        '@type': 'OfferCatalog',
        name: dict.serviceGroups[group.id].name,
        itemListElement: group.services.map((slug) => ({
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: dict.services[slug].name,
            url: absoluteUrl(localePath(locale, `/services/${slug}`)),
          },
        })),
      })),
    },
  }
}

/** schema.org FAQPage for the home page FAQ. */
export function faqJsonLd(locale: Locale) {
  const { faq } = getDictionary(locale).home
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: locale,
    mainEntity: faq.items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  }
}

/** schema.org Service + BreadcrumbList for a service page. */
export function serviceJsonLd(locale: Locale, slug: ServiceSlug) {
  const service = getDictionary(locale).services[slug]
  const url = absoluteUrl(localePath(locale, `/services/${slug}`))
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: service.metaTitle,
        serviceType: service.name,
        description: service.metaDescription,
        url,
        inLanguage: locale,
        provider: { '@id': organizationId },
        areaServed: { '@type': 'Country', name: site.areaServed },
      },
      {
        '@type': 'FAQPage',
        inLanguage: locale,
        mainEntity: service.faq.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: { '@type': 'Answer', text: item.answer },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: site.name, item: absoluteUrl(localePath(locale)) },
          { '@type': 'ListItem', position: 2, name: service.name, item: url },
        ],
      },
    ],
  }
}
