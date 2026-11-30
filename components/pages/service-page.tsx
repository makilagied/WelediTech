import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight, CircleCheck } from 'lucide-react'
import { serviceGroupIcons, serviceIcons } from '@/components/service-icons'
import { ContactCta } from '@/components/sections/contact-cta'
import { FaqSection } from '@/components/sections/faq-section'
import { JsonLd } from '@/components/site/json-ld'
import { PageHero } from '@/components/site/page-hero'
import { SiteShell } from '@/components/site/site-shell'
import { getDictionary, serviceGroupOf, serviceSlugs, type ServiceSlug } from '@/content'
import { localePath, type Locale } from '@/lib/i18n'
import { pageMetadata } from '@/lib/metadata'
import { serviceJsonLd } from '@/lib/structured-data'

export function serviceStaticParams() {
  return serviceSlugs.map((slug) => ({ slug }))
}

export function serviceMetadata(locale: Locale, slug: ServiceSlug): Metadata {
  const service = getDictionary(locale).services[slug]
  return pageMetadata({ locale, path: `/services/${slug}`, title: `${service.metaTitle} | Weledi Tech`, description: service.metaDescription })
}

/**
 * One page per service. Every section is specific to the service (nothing repeats the home page):
 * hero, what we deliver, signs you need this, service FAQ, related services in the same group, and a
 * closing CTA that names the service.
 */
export function ServicePage({ locale, slug }: { locale: Locale; slug: ServiceSlug }) {
  const dict = getDictionary(locale)
  const service = dict.services[slug]
  const copy = dict.common.servicePage
  const group = serviceGroupOf(slug)
  const groupName = dict.serviceGroups[group.id].name
  const home = localePath(locale)
  const enquiryHref = `${localePath(locale, '/contact')}?service=${slug}`
  const Icon = serviceIcons[slug]
  const GroupIcon = serviceGroupIcons[group.id]

  return (
    <SiteShell locale={locale} path={`/services/${slug}`}>
      <JsonLd data={serviceJsonLd(locale, slug)} />

      <PageHero
        breadcrumbLabel={dict.common.breadcrumb.label}
        crumbs={[
          { label: dict.common.breadcrumb.home, href: home },
          { label: dict.common.breadcrumb.services, href: `${home}#capabilities` },
          { label: groupName, href: `${home}#capabilities-${group.id}` },
          { label: service.name },
        ]}
        titleLines={service.heroTitleLines}
        intro={service.heroIntro}
      >
        <div className="service-hero-meta">
          <span className="service-icon"><Icon aria-hidden="true" /></span>
          <span className="service-hero-group"><GroupIcon aria-hidden="true" /> {groupName}</span>
        </div>
        <Link className="button-primary" href={enquiryHref}>{copy.ctaButton} <ArrowUpRight aria-hidden="true" /></Link>
      </PageHero>

      <section className="content-section scroll-reveal" id="deliver" aria-labelledby="deliver-title">
        <div className="section-heading">
          <div>
            <span className="section-kicker"><i /> {copy.deliverKicker}</span>
            <h2 id="deliver-title">{service.deliverTitleLines[0]}<br /><span>{service.deliverTitleLines[1]}</span></h2>
          </div>
          <p>{service.deliverIntro}</p>
        </div>
        <div className="service-grid">
          {service.deliver.map((item, index) => (
            <article className="service-card feature-card" key={item.title}>
              <div className="service-card-top"><span className="feature-point" aria-hidden="true" /><span className="service-number">0{index + 1}</span></div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* "Signs you need this": reuses the dark approach-band layout with service-specific statements. */}
      <section className="approach-section fit-section scroll-reveal" id="fit" aria-labelledby="fit-title">
        <div className="approach-intro">
          <span className="section-kicker section-kicker-light"><i /> {copy.fitKicker}</span>
          <h2 id="fit-title">{copy.fitTitleLines[0]}<br />{copy.fitTitleLines[1]}</h2>
          <p>{copy.fitIntro}</p>
          <Link className="section-link" href={enquiryHref}>{copy.ctaButton} <ArrowUpRight aria-hidden="true" /></Link>
        </div>
        <ul className="approach-steps fit-list">
          {service.fit.map((sign, index) => (
            <li className="approach-step" key={sign}>
              <span className="approach-number">0{index + 1}</span>
              <p className="fit-text">{sign}</p>
              <CircleCheck className="step-arrow" aria-hidden="true" />
            </li>
          ))}
        </ul>
      </section>

      <FaqSection id="service-faq" copy={{ kicker: copy.faqKicker, titleLines: copy.faqTitleLines, intro: copy.faqIntro, items: service.faq }} />

      <section className="related-section scroll-reveal" aria-labelledby="related-title">
        <span className="section-kicker"><i /> {groupName.toUpperCase()}</span>
        <h2 id="related-title">{copy.relatedTitle}</h2>
        <div className="related-grid">
          {group.services.filter((other) => other !== slug).map((other) => {
            const OtherIcon = serviceIcons[other]
            return (
              <Link className="related-card" key={other} href={localePath(locale, `/services/${other}`)}>
                <span className="service-icon"><OtherIcon aria-hidden="true" /></span>
                <span className="related-text"><strong>{dict.services[other].name}</strong><span>{dict.services[other].summary}</span></span>
                <ArrowUpRight className="related-arrow" aria-hidden="true" />
              </Link>
            )
          })}
        </div>
      </section>

      <ContactCta
        locale={locale}
        id="service-cta"
        buttonHref={enquiryHref}
        buttonLabel={copy.ctaButton}
        copy={{ kicker: copy.cta.kicker, titleLines: [copy.cta.titleStart, `${service.name}.`], body: copy.cta.body, button: copy.ctaButton, asideLabel: copy.cta.asideLabel }}
      />
    </SiteShell>
  )
}
