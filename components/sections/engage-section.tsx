import type { Dictionary } from '@/content/types'

/** "How we engage": three working models, each with who it suits best. */
export function EngageSection({ id, copy }: { id: string; copy: Dictionary['home']['engage'] }) {
  return (
    <section className="content-section engage-section scroll-reveal" id={id} aria-labelledby={`${id}-title`}>
      <div className="section-heading">
        <div>
          <span className="section-kicker"><i /> {copy.kicker}</span>
          <h2 id={`${id}-title`}>{copy.titleLines[0]}<br /><span>{copy.titleLines[1]}</span></h2>
        </div>
        <p>{copy.intro}</p>
      </div>
      <div className="engage-grid">
        {copy.models.map((model, index) => (
          <article className="engage-card" key={model.title}>
            <span className="service-number">0{index + 1}</span>
            <h3>{model.title}</h3>
            <p>{model.description}</p>
            <div className="engage-best">
              <span>{copy.bestForLabel}</span>
              <p>{model.bestFor}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
