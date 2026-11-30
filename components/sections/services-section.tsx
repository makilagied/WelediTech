import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { serviceGroupIcons } from '@/components/service-icons'
import { getDictionary, serviceGroups } from '@/content'
import type { TitleLines } from '@/content/types'
import { localePath, type Locale } from '@/lib/i18n'

/** Services in three groups (Build / Connect / Grow); every service links to its own page. */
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
      <div className="service-groups">
        {serviceGroups.map((group, index) => {
          const Icon = serviceGroupIcons[group.id]
          const groupCopy = dict.serviceGroups[group.id]
          return (
            <article className="service-group" key={group.id} id={`${id}-${group.id}`} aria-labelledby={`${id}-${group.id}-title`}>
              <div className="service-card-top"><span className="service-icon"><Icon aria-hidden="true" /></span><span className="service-number">0{index + 1}</span></div>
              <h3 id={`${id}-${group.id}-title`}>{groupCopy.name}</h3>
              <p className="service-group-intro">{groupCopy.intro}</p>
              <ul className="service-links">
                {group.services.map((slug) => (
                  <li key={slug}>
                    <Link className="service-link" href={localePath(locale, `/services/${slug}`)}>
                      <span className="service-link-text"><strong>{dict.services[slug].name}</strong><span>{dict.services[slug].summary}</span></span>
                      <ArrowUpRight className="service-link-arrow" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </article>
          )
        })}
      </div>
    </section>
  )
}
