import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { principleIcons } from '@/components/home/home-page'
import { ApproachSection } from '@/components/sections/approach-section'
import { ContactCta } from '@/components/sections/contact-cta'
import { PrinciplesSection } from '@/components/sections/principles-section'
import { ServicesSection } from '@/components/sections/services-section'
import { PageHero } from '@/components/site/page-hero'
import { SiteShell } from '@/components/site/site-shell'
import { getDictionary } from '@/content'
import { localePath, type Locale } from '@/lib/i18n'
import { pageMetadata } from '@/lib/metadata'

export function aboutMetadata(locale: Locale): Metadata {
  const { about } = getDictionary(locale)
  return pageMetadata({ locale, path: '/about', title: about.metaTitle, description: about.metaDescription })
}

export function AboutPage({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale)
  const { about, home } = dict
  const contactHref = localePath(locale, '/contact')

  return (
    <SiteShell locale={locale} path="/about">
      <PageHero
        breadcrumbLabel={dict.common.breadcrumb.label}
        crumbs={[{ label: dict.common.breadcrumb.home, href: localePath(locale) }, { label: about.kicker }]}
        titleLines={about.titleLines}
        intro={about.intro}
      >
        <Link className="button-primary" href={contactHref}>{about.primaryCta} <ArrowUpRight aria-hidden="true" /></Link>
      </PageHero>

      <section className="content-section story-section scroll-reveal" aria-labelledby="name-title">
        <div className="section-heading">
          <div>
            <span className="section-kicker"><i /> {about.name.kicker}</span>
            <h2 id="name-title">{about.name.title}</h2>
          </div>
          <p>{about.name.body}</p>
        </div>
      </section>

      <PrinciplesSection id="principles" kicker={home.principles.kicker} titleLines={home.principles.titleLines} intro={home.principles.intro} items={home.principles.items} icons={principleIcons} />

      <ApproachSection id="approach" kicker={home.approach.kicker} titleLines={home.approach.titleLines} intro={home.approach.intro} link={{ href: contactHref, label: home.approach.link }} steps={home.approach.steps} />

      <ServicesSection locale={locale} id="services" kicker={home.servicesSection.kicker} titleLines={about.servicesTitleLines} intro={home.servicesSection.intro} />

      <ContactCta locale={locale} />
    </SiteShell>
  )
}
