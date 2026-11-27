import type { LucideIcon } from 'lucide-react'
import type { Item, TitleLines } from '@/content/types'

/** Light panel with a heading and three icon cards. */
export function PrinciplesSection({ id, kicker, titleLines, intro, items, icons, className }: {
  id: string
  kicker: string
  titleLines: TitleLines
  intro: string
  items: readonly Item[]
  icons: readonly LucideIcon[]
  className?: string
}) {
  return (
    <section className={className ? `principles-section scroll-reveal ${className}` : 'principles-section scroll-reveal'} id={id} aria-labelledby={`${id}-title`}>
      <div className="principles-heading">
        <span className="section-kicker"><i /> {kicker}</span>
        <h2 id={`${id}-title`}>{titleLines[0]}<br /><span>{titleLines[1]}</span></h2>
        <p>{intro}</p>
      </div>
      <div className="principles-grid">
        {items.map((item, index) => {
          const Icon = icons[index % icons.length]
          return (
            <article className="principle-card" key={item.title}>
              <span className="principle-icon"><Icon aria-hidden="true" /></span>
              <span className="principle-number">0{index + 1}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          )
        })}
      </div>
    </section>
  )
}
