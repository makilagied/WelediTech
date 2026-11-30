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
  /** Three situations that mean this service is a good fit ("Signs you need this"). */
  fit: readonly string[]
  /** Service-specific questions, also emitted as FAQPage structured data. */
  faq: readonly { question: string; answer: string }[]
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
      fitKicker: string
      fitTitleLines: TitleLines
      fitIntro: string
      faqKicker: string
      faqTitleLines: TitleLines
      faqIntro: string
      relatedTitle: string
      ctaButton: string
      /** Closing CTA: the second title line is the service name. */
      cta: { kicker: string; titleStart: string; body: string; asideLabel: string }
    }
    footer: { note: string; rights: string; companyTitle: string; contactTitle: string; privacy: string }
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
    industries: { kicker: string; title: string; intro: string; link: string; indexLabel: string; items: readonly Item[] }
    engage: { kicker: string; titleLines: TitleLines; intro: string; bestForLabel: string; models: readonly (Item & { bestFor: string })[] }
    principles: { kicker: string; titleLines: TitleLines; intro: string; items: readonly Item[] }
    faq: { kicker: string; titleLines: TitleLines; intro: string; items: readonly { question: string; answer: string }[] }
  }
  privacy: {
    metaTitle: string
    metaDescription: string
    kicker: string
    titleLines: TitleLines
    intro: string
    updated: string
    sections: readonly { title: string; paragraphs: readonly string[] }[]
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
    /** Dictionary-entry style band explaining the name. */
    name: { kicker: string; word: string; pronunciation: string; wordType: string; definition: string; body: string }
    mission: { kicker: string; titleLines: TitleLines; items: readonly Item[] }
    local: { kicker: string; titleLines: TitleLines; intro: string; items: readonly Item[] }
    /** Closing call to action, distinct from the shared one used on the home and service pages. */
    cta: { kicker: string; titleLines: TitleLines; body: string; button: string; asideLabel: string }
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
      submit: string
      submitWhatsapp: string
      /** Shown under the buttons; the privacy link text is appended. */
      note: string
      privacyLink: string
      /** Shown after submitting, when the visitor's email app opens; the email address is appended. */
      sent: string
      subject: string
      bodyLabels: { name: string; organization: string; email: string; phone: string; service: string }
    }
    details: { title: string; email: string; phone: string; whatsapp: string; address: string }
    next: { title: string; steps: readonly Item[] }
    faq: { kicker: string; titleLines: TitleLines; intro: string }
  }
}
