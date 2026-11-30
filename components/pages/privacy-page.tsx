import type { Metadata } from 'next'
import { PageHero } from '@/components/site/page-hero'
import { SiteShell } from '@/components/site/site-shell'
import { getDictionary } from '@/content'
import { localePath, type Locale } from '@/lib/i18n'
import { pageMetadata } from '@/lib/metadata'
import { site } from '@/lib/site'

export function privacyMetadata(locale: Locale): Metadata {
  const { privacy } = getDictionary(locale)
  return pageMetadata({ locale, path: '/privacy', title: privacy.metaTitle, description: privacy.metaDescription })
}

/** Privacy policy (draft for legal review). Copy lives in the dictionaries under `privacy`. */
export function PrivacyPage({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale)
  const { privacy } = dict

  return (
    <SiteShell locale={locale} path="/privacy">
      <PageHero
        breadcrumbLabel={dict.common.breadcrumb.label}
        crumbs={[{ label: dict.common.breadcrumb.home, href: localePath(locale) }, { label: privacy.kicker }]}
        titleLines={privacy.titleLines}
        intro={privacy.intro}
      >
        <p className="policy-updated">{privacy.updated}</p>
      </PageHero>

      <article className="policy">
        {privacy.sections.map((section, index) => (
          <section className="policy-section" key={section.title} aria-labelledby={`policy-${index}`}>
            <span className="service-number">{String(index + 1).padStart(2, '0')}</span>
            <div>
              <h2 id={`policy-${index}`}>{section.title}</h2>
              {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </section>
        ))}
        <p className="policy-contact"><a href={`mailto:${site.email}`}>{site.email}</a></p>
      </article>
    </SiteShell>
  )
}
