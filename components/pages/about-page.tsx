import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight, Languages, MapPinned, PlugZap, Signal } from 'lucide-react'
import { principleIcons } from '@/components/home/home-page'
import { serviceGroupIcons } from '@/components/service-icons'
import { ApproachSection } from '@/components/sections/approach-section'
import { ContactCta } from '@/components/sections/contact-cta'
import { PrinciplesSection } from '@/components/sections/principles-section'
import { PageHero } from '@/components/site/page-hero'
import { SiteShell } from '@/components/site/site-shell'
import { getDictionary, serviceGroups } from '@/content'
import { localePath, type Locale } from '@/lib/i18n'
import { pageMetadata } from '@/lib/metadata'

// Same order as about.local.items in the dictionaries.
const localIcons = [PlugZap, Signal, MapPinned, Languages]
// Lines entering from the right and converging toward the word (viewBox 600x320, point at 0,160).
const nameLines = [16, 72, 128, 160, 192, 248, 304]

export function aboutMetadata(locale: Locale): Metadata {
  const { about } = getDictionary(locale)
  return pageMetadata({ locale, path: '/about', title: about.metaTitle, description: about.metaDescription })
}

export function AboutPage({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale)
  const { about, home } = dict
  const homePath = localePath(locale)
  const contactHref = localePath(locale, '/contact')

  return (
    <SiteShell locale={locale} path="/about">
      <PageHero
        breadcrumbLabel={dict.common.breadcrumb.label}
        crumbs={[{ label: dict.common.breadcrumb.home, href: homePath }, { label: about.kicker }]}
        titleLines={about.titleLines}
        intro={about.intro}
      >
        <Link className="button-primary" href={contactHref}>{about.primaryCta} <ArrowUpRight aria-hidden="true" /></Link>
      </PageHero>

      {/* The name, set like a dictionary entry, with the converge lines resolving into the word. */}
      <section className="name-band scroll-reveal" aria-labelledby="name-title">
        <svg className="name-lines" viewBox="0 0 600 320" preserveAspectRatio="none" aria-hidden="true">
          {nameLines.map((y) => <path key={y} d={`M600 ${y}C300 ${y} 220 160 0 160`} />)}
        </svg>
        <div className="name-entry">
          <span className="section-kicker section-kicker-light"><i /> {about.name.kicker}</span>
          <h2 id="name-title" lang="sw">{about.name.word}<span className="name-point" aria-hidden="true" /></h2>
          <p className="name-meta"><span>{about.name.pronunciation}</span><span>{about.name.wordType}</span></p>
        </div>
        <div className="name-definition">
          <p className="name-def">{about.name.definition}</p>
          <p>{about.name.body}</p>
        </div>
      </section>

      <section className="content-section mission-section scroll-reveal" aria-labelledby="mission-title">
        <div className="section-heading">
          <div>
            <span className="section-kicker"><i /> {about.mission.kicker}</span>
            <h2 id="mission-title">{about.mission.titleLines[0]}<br /><span>{about.mission.titleLines[1]}</span></h2>
          </div>
        </div>
        <div className="mission-grid">
          {about.mission.items.map((item) => (
            <article className="mission-card" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="principles-section local-section scroll-reveal" aria-labelledby="local-title">
        <div className="principles-heading">
          <span className="section-kicker"><i /> {about.local.kicker}</span>
          <h2 id="local-title">{about.local.titleLines[0]}<br /><span>{about.local.titleLines[1]}</span></h2>
          <p>{about.local.intro}</p>
        </div>
        <div className="local-grid">
          {about.local.items.map((item, index) => {
            const Icon = localIcons[index % localIcons.length]
            return (
              <article className="local-card" key={item.title}>
                <span className="principle-icon"><Icon aria-hidden="true" /></span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            )
          })}
        </div>
      </section>

      <ApproachSection id="approach" kicker={home.approach.kicker} titleLines={home.approach.titleLines} intro={home.approach.intro} link={{ href: contactHref, label: home.approach.link }} steps={home.approach.steps} />

      <PrinciplesSection id="principles" className="principles-after-dark" kicker={home.principles.kicker} titleLines={home.principles.titleLines} intro={home.principles.intro} items={home.principles.items} icons={principleIcons} />

      <section className="content-section scroll-reveal" aria-labelledby="about-services-title">
        <div className="section-heading">
          <div>
            <span className="section-kicker"><i /> {about.services.kicker}</span>
            <h2 id="about-services-title">{about.services.titleLines[0]}<br /><span>{about.services.titleLines[1]}</span></h2>
          </div>
          <p>{about.services.intro}</p>
        </div>
        <div className="related-grid">
          {serviceGroups.map((group) => {
            const Icon = serviceGroupIcons[group.id]
            const copy = dict.serviceGroups[group.id]
            return (
              <Link className="related-card" key={group.id} href={`${homePath}#capabilities-${group.id}`}>
                <span className="service-icon"><Icon aria-hidden="true" /></span>
                <span className="related-text"><strong>{copy.name} · {group.services.length} {about.services.countLabel}</strong><span>{copy.intro}</span></span>
                <ArrowUpRight className="related-arrow" aria-hidden="true" />
              </Link>
            )
          })}
        </div>
      </section>

      <ContactCta locale={locale} />
    </SiteShell>
  )
}
