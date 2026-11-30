import { Plus } from 'lucide-react'
import type { Dictionary } from '@/content/types'

/** Frequently asked questions as native <details> disclosures: accessible and no JavaScript needed. */
export function FaqSection({ id, copy }: { id: string; copy: Dictionary['home']['faq'] }) {
  return (
    <section className="content-section faq-section scroll-reveal" id={id} aria-labelledby={`${id}-title`}>
      <div className="faq-layout">
        <div className="faq-intro">
          <span className="section-kicker"><i /> {copy.kicker}</span>
          <h2 id={`${id}-title`}>{copy.titleLines[0]}<br /><span>{copy.titleLines[1]}</span></h2>
          <p>{copy.intro}</p>
        </div>
        <div className="faq-list">
          {copy.items.map((item) => (
            <details className="faq-item" key={item.question}>
              <summary>
                <span>{item.question}</span>
                <Plus className="faq-icon" aria-hidden="true" />
              </summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
