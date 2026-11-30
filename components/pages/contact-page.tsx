import type { Metadata } from 'next'
import { ContactForm } from '@/components/pages/contact-form'
import { FaqSection } from '@/components/sections/faq-section'
import { PageHero } from '@/components/site/page-hero'
import { SiteShell } from '@/components/site/site-shell'
import { getDictionary, serviceGroups } from '@/content'
import { localePath, type Locale } from '@/lib/i18n'
import { pageMetadata } from '@/lib/metadata'
import { site, telHref, whatsappHref } from '@/lib/site'

// The home FAQ entries most useful before getting in touch: cost, timeline, integrations, getting started.
const contactFaqIndexes = [0, 1, 2, 6]

export function contactMetadata(locale: Locale): Metadata {
  const { contact } = getDictionary(locale)
  return pageMetadata({ locale, path: '/contact', title: contact.metaTitle, description: contact.metaDescription })
}

export function ContactPage({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale)
  const { contact } = dict
  const groups = serviceGroups.map((group) => ({
    name: dict.serviceGroups[group.id].name,
    services: group.services.map((slug) => ({ slug, name: dict.services[slug].name })),
  }))
  const faqItems = contactFaqIndexes.map((index) => dict.home.faq.items[index]).filter(Boolean)

  return (
    <SiteShell locale={locale} path="/contact">
      <PageHero
        breadcrumbLabel={dict.common.breadcrumb.label}
        crumbs={[{ label: dict.common.breadcrumb.home, href: localePath(locale) }, { label: contact.kicker }]}
        titleLines={contact.titleLines}
        intro={contact.intro}
      />

      <section className="contact-page" aria-label={contact.form.title}>
        <ContactForm labels={contact.form} groups={groups} email={site.email} whatsapp={site.whatsapp} privacyHref={localePath(locale, '/privacy')} />

        <aside className="contact-side">
          <div className="contact-details" aria-labelledby="next-title">
            <h2 id="next-title">{contact.next.title}</h2>
            <ol className="next-steps">
              {contact.next.steps.map((step, index) => (
                <li key={step.title}>
                  <span className="next-index">0{index + 1}</span>
                  <div><strong>{step.title}</strong><p>{step.description}</p></div>
                </li>
              ))}
            </ol>
            <svg className="details-diagram" viewBox="0 0 180 72" aria-hidden="true">
              <path d="M0 8C90 8 110 56 164 56" />
              <path d="M0 32C90 32 120 56 164 56" />
              <path d="M0 56H164" />
              <circle cx="164" cy="56" r="4" />
            </svg>
          </div>

          <div className="contact-methods" aria-labelledby="contact-details-title">
            <h2 id="contact-details-title">{contact.details.title}</h2>
            <dl>
              <div><dt>{contact.details.email}</dt><dd><a href={`mailto:${site.email}`}>{site.email}</a></dd></div>
              {site.phone && <div><dt>{contact.details.phone}</dt><dd><a href={telHref(site.phone)}>{site.phone}</a></dd></div>}
              {site.whatsapp && (
                <div><dt>{contact.details.whatsapp}</dt><dd><a href={whatsappHref(site.whatsapp)} target="_blank" rel="noopener noreferrer">+{site.whatsapp}</a></dd></div>
              )}
              {site.address && (
                <div><dt>{contact.details.address}</dt><dd>{site.address.street}<br />{site.address.city}, {site.address.country}</dd></div>
              )}
            </dl>
          </div>
        </aside>
      </section>

      <FaqSection id="contact-faq" copy={{ ...contact.faq, items: faqItems }} />
    </SiteShell>
  )
}
