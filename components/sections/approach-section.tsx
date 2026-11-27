import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import type { Item, TitleLines } from '@/content/types'

/** Dark block with an intro on the left and four numbered steps on the right. */
export function ApproachSection({ id, kicker, titleLines, intro, link, steps }: {
  id: string
  kicker: string
  titleLines: TitleLines
  intro: string
  link?: { href: string; label: string }
  steps: readonly Item[]
}) {
  return (
    <section className="approach-section scroll-reveal" id={id} aria-labelledby={`${id}-title`}>
      <div className="approach-intro">
        <span className="section-kicker section-kicker-light"><i /> {kicker}</span>
        <h2 id={`${id}-title`}>{titleLines[0]}<br />{titleLines[1]}</h2>
        <p>{intro}</p>
        {link && <Link className="section-link" href={link.href}>{link.label} <ArrowUpRight aria-hidden="true" /></Link>}
      </div>
      <div className="approach-steps">
        {steps.map((step, index) => (
          <article className="approach-step" key={step.title}>
            <span className="approach-number">0{index + 1}</span>
            <div><h3>{step.title}</h3><p>{step.description}</p></div>
            <ArrowRight className="step-arrow" aria-hidden="true" />
          </article>
        ))}
      </div>
    </section>
  )
}
