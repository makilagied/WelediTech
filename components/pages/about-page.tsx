import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight, Languages, MapPinned, PlugZap, Signal } from 'lucide-react'
import { ContactCta } from '@/components/sections/contact-cta'
import { PageHero } from '@/components/site/page-hero'
import { SiteShell } from '@/components/site/site-shell'
import { getDictionary } from '@/content'
import { localePath, type Locale } from '@/lib/i18n'
import { pageMetadata } from '@/lib/metadata'

// Same order as about.local.items in the dictionaries.
const localIcons = [PlugZap, Signal, MapPinned, Languages]
// Lines fanning out from the dot after "Weledi" (viewBox 1100x320, dot at 0,160).
const nameLines = [8, 64, 120, 160, 200, 256, 312]

export function aboutMetadata(locale: Locale): Metadata {
  const { about } = getDictionary(locale)
  return pageMetadata({ locale, path: '/about', title: about.metaTitle, description: about.metaDescription })
}

export function AboutPage({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale)
  const { about } = dict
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
        <div className="name-entry">
          <span className="section-kicker section-kicker-light"><i /> {about.name.kicker}</span>
          <h2 id="name-title" lang="sw">
            {about.name.word}
            {/* The lines are anchored to the dot itself, so they always meet it whatever the screen size. */}
            <span className="name-point" aria-hidden="true">
              <svg className="name-lines" viewBox="0 0 1100 320" aria-hidden="true">
                <defs>
                  <linearGradient id="name-line-stroke" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1100" y2="0">
                    <stop offset="0" stopColor="#8bd9f7" stopOpacity="0.55" />
                    <stop offset="0.35" stopColor="#8bd9f7" stopOpacity="0.14" />
                    <stop offset="1" stopColor="#8bd9f7" stopOpacity="0.04" />
                  </linearGradient>
                </defs>
                {nameLines.map((y) => <path key={y} d={`M0 160C220 160 360 ${y} 1100 ${y}`} />)}
              </svg>
            </span>
          </h2>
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

      {/* About-only content: no home-page sections are repeated here. */}
      <ContactCta locale={locale} id="about-cta" copy={about.cta} buttonLabel={about.cta.button} />
    </SiteShell>
  )
}
