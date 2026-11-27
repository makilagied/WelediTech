import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { serviceIcons } from '@/components/service-icons'
import { getDictionary, serviceSlugs } from '@/content'
import type { TitleLines } from '@/content/types'
import { localePath, type Locale } from '@/lib/i18n'

/** The four service cards, each linking to its own page. */
export function ServicesSection({ locale, id, kicker, titleLines, intro }: { locale: Locale; id: string; kicker: string; titleLines: TitleLines; intro: string }) {
  const dict = getDictionary(locale)

  return (
    <section className="content-section capabilities-section scroll-reveal" id={id} aria-labelledby={`${id}-title`}>
      <div className="section-heading">
        <div>
          <span className="section-kicker"><i /> {kicker}</span>
          <h2 id={`${id}-title`}>{titleLines[0]}<br /><span>{titleLines[1]}</span></h2>
        </div>
        <p>{intro}</p>
      </div>
      <div className="service-grid">
        {serviceSlugs.map((slug, index) => {
          const service = dict.services[slug]
          const Icon = serviceIcons[slug]
          return (
            <article className="service-card" key={slug}>
              <div className="service-card-top"><span className="service-icon"><Icon aria-hidden="true" /></span><span className="service-number">0{index + 1}</span></div>
              <h3><Link className="card-link" href={localePath(locale, `/services/${slug}`)}>{service.name}</Link></h3>
              <p>{service.summary}</p>
              <div className="service-tags">{service.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
              <span className="card-more" aria-hidden="true">{dict.common.learnMore} <ArrowUpRight /></span>
            </article>
          )
        })}
      </div>
    </section>
  )
}
