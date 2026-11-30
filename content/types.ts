/**
 * The service catalogue: three groups of four. Order here is the order everywhere
 * (home section, footer, contact form, sitemap). Copy for each lives in the dictionaries.
 */
export const serviceGroups = [
  { id: 'build', services: ['web-development', 'mobile-app-development', 'custom-business-systems', 'ui-ux-design'] },
  { id: 'connect', services: ['payment-integration', 'ussd-sms', 'government-integrations', 'cloud-devops'] },
  { id: 'grow', services: ['ai-data-analytics', 'system-modernization', 'it-consulting', 'maintenance-support'] },
] as const

export type ServiceGroupId = (typeof serviceGroups)[number]['id']
export type ServiceSlug = (typeof serviceGroups)[number]['services'][number]

export const serviceSlugs: readonly ServiceSlug[] = serviceGroups.flatMap((group) => group.services)

export function serviceGroupOf(slug: ServiceSlug): (typeof serviceGroups)[number] {
  return serviceGroups.find((group) => (group.services as readonly ServiceSlug[]).includes(slug))!
}

/** Two-line headings: the second line is rendered in the brand blue. */
export type TitleLines = readonly [string, string]
export type Item = { title: string; description: string }

export type ServiceContent = {
  name: string
  /** One line shown in lists (home section, related services). */
  summary: string
  metaTitle: string
  metaDescription: string
  heroTitleLines: TitleLines
  heroIntro: string
  deliverTitleLines: TitleLines
  deliverIntro: string
  deliver: readonly Item[]
}

export type Dictionary = {
  meta: { siteTitle: string; siteDescription: string; ogImage: string; ogAlt: string }
  common: {
    skipToContent: string
    nav: { label: string; home: string; services: string; approach: string; about: string; cta: string; openMenu: string; closeMenu: string }
    language: { label: string }
    breadcrumb: { label: string; home: string; services: string }
    contactCta: { kicker: string; titleLines: TitleLines; body: string; button: string; asideLabel: string }
    servicePage: {
      deliverKicker: string
      processKicker: string
      processTitleLines: TitleLines
      processIntro: string
      expectKicker: string
      expectTitleLines: TitleLines
      expectIntro: string
      relatedTitle: string
      ctaButton: string
    }
    footer: { note: string; rights: string; companyTitle: string; contactTitle: string }
    notFound: { metaTitle: string; title: string; body: string; home: string; contact: string }
  }
  home: {
    eyebrow: string
    titleLines: TitleLines
    description: string
    primaryCta: string
    secondaryCta: string
    stage: { ariaLabel: string; imageAlt: string; toplineLeft: string; toplineRight: string; controlLabel: string; tabsLabel: string }
    capabilities: readonly { label: string; title: string; detail: string }[]
    rail: { ariaLabel: string; inputs: readonly string[]; output: string; link: string }
    servicesSection: { kicker: string; titleLines: TitleLines; intro: string }
    approach: { kicker: string; titleLines: TitleLines; intro: string; link: string; steps: readonly Item[] }
    work: { kicker: string; title: string; intro: string; link: string; indexLabel: string; themes: readonly Item[] }
    principles: { kicker: string; titleLines: TitleLines; intro: string; items: readonly Item[] }
  }
  serviceGroups: Record<ServiceGroupId, { name: string; intro: string }>
  services: Record<ServiceSlug, ServiceContent>
  about: {
    metaTitle: string
    metaDescription: string
    kicker: string
    titleLines: TitleLines
    intro: string
    primaryCta: string
    name: { kicker: string; title: string; body: string }
    servicesTitleLines: TitleLines
  }
  contact: {
    metaTitle: string
    metaDescription: string
    kicker: string
    titleLines: TitleLines
    intro: string
    form: {
      title: string
      name: string
      organization: string
      email: string
      phone: string
      service: string
      servicePlaceholder: string
      other: string
      message: string
      submitEmail: string
      submitWhatsapp: string
      note: string
      sent: string
      subject: string
      bodyLabels: { name: string; organization: string; email: string; phone: string; service: string }
    }
    details: { title: string; email: string; phone: string; whatsapp: string; address: string }
  }
}
