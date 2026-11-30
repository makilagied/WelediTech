import type { CSSProperties } from 'react'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { getDictionary } from '@/content'
import type { Dictionary } from '@/content/types'
import { localePath, type Locale } from '@/lib/i18n'
import { site } from '@/lib/site'

// Start heights of the lines that converge on the contact point (svg is 900x560, point at 900,280).
const contactLines = [24, 110, 196, 280, 364, 450, 536]

/** Closing call to action: faint lines converge on a glowing point beside the email address. */
export function ContactCta({ locale, id = 'contact', buttonHref, buttonLabel, copy }: {
  locale: Locale
  id?: string
  buttonHref?: string
  buttonLabel?: string
  /** Page-specific wording; defaults to the shared common.contactCta copy. */
  copy?: Dictionary['common']['contactCta']
}) {
  const contactCta = copy ?? getDictionary(locale).common.contactCta

  return (
    <section className="contact-section scroll-reveal" id={id} aria-labelledby={`${id}-title`}>
      <div className="contact-content">
        <span className="section-kicker section-kicker-light"><i /> {contactCta.kicker}</span>
        <h2 id={`${id}-title`}>{contactCta.titleLines[0]}<br />{contactCta.titleLines[1]}</h2>
        <p>{contactCta.body}</p>
        <Link className="contact-button" href={buttonHref ?? localePath(locale, '/contact')}>{buttonLabel ?? contactCta.button} <ArrowUpRight aria-hidden="true" /></Link>
      </div>
      <div className="contact-aside">
        <span>{contactCta.asideLabel}</span>
        <a href={`mailto:${site.email}`}>{site.email}</a>
        <svg className="contact-lines" viewBox="0 0 900 560" aria-hidden="true">
          <defs>
            <linearGradient id="contact-line-stroke" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="900" y2="0">
              <stop offset="0" stopColor="#8bd9f7" stopOpacity="0" />
              <stop offset="0.55" stopColor="#8bd9f7" stopOpacity="0.12" />
              <stop offset="1" stopColor="#8bd9f7" stopOpacity="0.6" />
            </linearGradient>
          </defs>
          {contactLines.map((y, index) => (
            <path key={y} d={`M0 ${y}C450 ${y} 600 280 900 280`} pathLength={1} style={{ '--i': index } as CSSProperties} />
          ))}
        </svg>
        <span className="contact-point" aria-hidden="true" />
      </div>
    </section>
  )
}
