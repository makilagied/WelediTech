import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Focus, GraduationCap, HeartPulse, Landmark, PiggyBank, RefreshCw, ShieldCheck, Smartphone, Store } from 'lucide-react'
import { CapabilityStage } from '@/components/home/capability-stage'
import { ApproachSection } from '@/components/sections/approach-section'
import { ContactCta } from '@/components/sections/contact-cta'
import { EngageSection } from '@/components/sections/engage-section'
import { FaqSection } from '@/components/sections/faq-section'
import { PrinciplesSection } from '@/components/sections/principles-section'
import { ServicesSection } from '@/components/sections/services-section'
import { JsonLd } from '@/components/site/json-ld'
import { SiteShell } from '@/components/site/site-shell'
import { getDictionary } from '@/content'
import { localePath, type Locale } from '@/lib/i18n'
import { pageMetadata } from '@/lib/metadata'
import { faqJsonLd } from '@/lib/structured-data'

// Same order as home.industries.items in the dictionaries.
const industryIcons = [PiggyBank, Landmark, GraduationCap, HeartPulse, Store, Smartphone]
export const principleIcons = [ShieldCheck, Focus, RefreshCw]

export function homeMetadata(locale: Locale): Metadata {
  const { meta } = getDictionary(locale)
  return pageMetadata({ locale, path: '/', title: meta.siteTitle, description: meta.siteDescription })
}

export function HomePage({ locale }: { locale: Locale }) {
  const { home } = getDictionary(locale)
  const contactHref = localePath(locale, '/contact')

  return (
    <SiteShell locale={locale} path="/">
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-intro">
          <div className="hero-title-block">
            <div className="eyebrow"><span className="status-pulse" /> {home.eyebrow}</div>
            <h1 id="hero-title">{home.titleLines[0]}<br /><span>{home.titleLines[1]}</span></h1>
          </div>
          <div className="hero-aside">
            <p className="hero-description">{home.description}</p>
            <Link className="button-primary" href={contactHref}>{home.primaryCta} <ArrowUpRight aria-hidden="true" /></Link>
            <a className="text-link" href="#approach">{home.secondaryCta} <ArrowRight aria-hidden="true" /></a>
          </div>
        </div>

        <div className="system-stage" id="systems" aria-label={home.stage.ariaLabel}>
          <img className="system-art" src="/weledi-systems.webp" width={1568} height={672} alt={home.stage.imageAlt} fetchPriority="high" />
          <div className="stage-shade" aria-hidden="true" />
          <div className="stage-topline"><span><i /> {home.stage.toplineLeft}</span><span>{home.stage.toplineRight}</span></div>
          <CapabilityStage capabilities={home.capabilities} controlLabel={home.stage.controlLabel} tabsLabel={home.stage.tabsLabel} />
        </div>
      </section>

      {/* The logo's idea in content form: many inputs converging into one direction. */}
      <section className="converge-rail" aria-label={home.rail.ariaLabel}>
        <ul className="converge-inputs">
          {home.rail.inputs.map((input) => <li key={input}>{input}</li>)}
        </ul>
        <div className="converge-lines" aria-hidden="true">
          <svg viewBox="0 0 100 60" preserveAspectRatio="none">
            <defs>
              <linearGradient id="converge-rail-stroke" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="100" y2="0">
                <stop offset="0" stopColor="#171d2a" stopOpacity="0.2" />
                <stop offset="1" stopColor="#3459db" />
              </linearGradient>
            </defs>
            <path d="M0 10C55 10 45 30 100 30" />
            <path d="M0 30H100" />
            <path d="M0 50C55 50 45 30 100 30" />
          </svg>
        </div>
        <p className="converge-output"><span className="converge-point" aria-hidden="true" />{home.rail.output}</p>
        <a className="converge-link" href="#approach">{home.rail.link} <ArrowUpRight aria-hidden="true" /></a>
      </section>

      <ServicesSection locale={locale} id="capabilities" kicker={home.servicesSection.kicker} titleLines={home.servicesSection.titleLines} intro={home.servicesSection.intro} />

      {/* Industries reuse the work-panel layout (copy left, list right, converge diagram in the corner). */}
      <section className="work-section scroll-reveal" id="industries" aria-labelledby="industries-title">
        <div className="work-copy">
          <span className="section-kicker section-kicker-light"><i /> {home.industries.kicker}</span>
          <h2 id="industries-title">{home.industries.title}</h2>
          <p>{home.industries.intro}</p>
          <Link className="work-link" href={contactHref}>{home.industries.link} <ArrowUpRight aria-hidden="true" /></Link>
        </div>
        <div className="work-list industries-list">
          {home.industries.items.map((item, index) => {
            const Icon = industryIcons[index % industryIcons.length]
            return (
              <article className="work-row" key={item.title}>
                <span className="work-row-icon"><Icon aria-hidden="true" /></span>
                <div><span className="work-row-index">0{index + 1} / {home.industries.indexLabel}</span><h3>{item.title}</h3><p>{item.description}</p></div>
              </article>
            )
          })}
          <svg className="work-diagram" viewBox="0 0 180 72" aria-hidden="true">
            <defs>
              <linearGradient id="work-diagram-stroke" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="164" y2="0">
                <stop offset="0" stopColor="#3459db" stopOpacity="0" />
                <stop offset="1" stopColor="#3459db" stopOpacity="0.4" />
              </linearGradient>
            </defs>
            <path d="M0 8C90 8 110 56 164 56" />
            <path d="M0 32C90 32 120 56 164 56" />
            <path d="M0 56H164" />
            <circle className="work-diagram-ring" cx="164" cy="56" r="8" />
            <circle className="work-diagram-point" cx="164" cy="56" r="3.5" />
          </svg>
        </div>
      </section>

      <ApproachSection id="approach" kicker={home.approach.kicker} titleLines={home.approach.titleLines} intro={home.approach.intro} link={{ href: contactHref, label: home.approach.link }} steps={home.approach.steps} />

      <EngageSection id="engage" copy={home.engage} />

      <PrinciplesSection id="principles" kicker={home.principles.kicker} titleLines={home.principles.titleLines} intro={home.principles.intro} items={home.principles.items} icons={principleIcons} />

      <FaqSection id="faq" copy={home.faq} />
      <JsonLd data={faqJsonLd(locale)} />

      <ContactCta locale={locale} />
    </SiteShell>
  )
}
