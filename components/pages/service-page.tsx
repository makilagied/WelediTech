import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { principleIcons } from '@/components/home/home-page'
import { serviceIcons } from '@/components/service-icons'
import { ApproachSection } from '@/components/sections/approach-section'
import { ContactCta } from '@/components/sections/contact-cta'
import { PrinciplesSection } from '@/components/sections/principles-section'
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
 * One page per service. Only the hero and "what we deliver" are service-specific;
 * the process, standards and call to action are shared across all services.
 */
export function ServicePage({ locale, slug }: { locale: Locale; slug: ServiceSlug }) {
  const dict = getDictionary(locale)
  const service = dict.services[slug]
  const copy = dict.common.servicePage
  const group = serviceGroupOf(slug)
  const groupName = dict.serviceGroups[group.id].name
  const home = localePath(locale)
  const enquiryHref = `${localePath(locale, '/contact')}?service=${slug}`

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

      <ApproachSection id="process" kicker={copy.processKicker} titleLines={copy.processTitleLines} intro={copy.processIntro} steps={dict.home.approach.steps} />

      <PrinciplesSection id="expect" className="expect-section" kicker={copy.expectKicker} titleLines={copy.expectTitleLines} intro={copy.expectIntro} items={dict.home.principles.items} icons={principleIcons} />

      <section className="related-section scroll-reveal" aria-labelledby="related-title">
        <span className="section-kicker"><i /> {groupName.toUpperCase()}</span>
        <h2 id="related-title">{copy.relatedTitle}</h2>
        <div className="related-grid">
          {group.services.filter((other) => other !== slug).map((other) => {
            const Icon = serviceIcons[other]
            return (
              <Link className="related-card" key={other} href={localePath(locale, `/services/${other}`)}>
                <span className="service-icon"><Icon aria-hidden="true" /></span>
                <span className="related-text"><strong>{dict.services[other].name}</strong><span>{dict.services[other].summary}</span></span>
                <ArrowUpRight className="related-arrow" aria-hidden="true" />
              </Link>
            )
          })}
        </div>
      </section>

      <ContactCta locale={locale} buttonHref={enquiryHref} buttonLabel={copy.ctaButton} />
    </SiteShell>
  )
}
