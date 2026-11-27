export const serviceSlugs = ['custom-software', 'cloud-platforms', 'applied-intelligence', 'modernization'] as const
export type ServiceSlug = (typeof serviceSlugs)[number]

/** Two-line headings: the second line is rendered in the brand blue. */
export type TitleLines = readonly [string, string]
export type Item = { title: string; description: string }

export type ServiceContent = {
  name: string
  summary: string
  tags: readonly [string, string]
  metaTitle: string
  metaDescription: string
  heroTitleLines: TitleLines
  heroIntro: string
  buildTitleLines: TitleLines
  buildIntro: string
  build: readonly Item[]
  process: readonly Item[]
  expect: readonly Item[]
}

export type Dictionary = {
  meta: { siteTitle: string; siteDescription: string; ogImage: string; ogAlt: string }
  common: {
    skipToContent: string
    nav: { label: string; home: string; services: string; approach: string; about: string; cta: string; openMenu: string; closeMenu: string }
    language: { label: string }
    learnMore: string
    breadcrumb: { label: string; home: string; services: string }
    contactCta: { kicker: string; titleLines: TitleLines; body: string; button: string; asideLabel: string }
    servicePage: {
      buildKicker: string
      processKicker: string
      processTitleLines: TitleLines
      processIntro: string
      expectKicker: string
      expectTitleLines: TitleLines
      expectIntro: string
      relatedKicker: string
      relatedTitle: string
      ctaButton: string
    }
    footer: { note: string; rights: string; servicesTitle: string; companyTitle: string; contactTitle: string }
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
