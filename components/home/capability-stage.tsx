'use client'

import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'

type Capability = { label: string; title: string; detail: string }

/** Interactive message + tabs overlaid on the hero artwork. */
export function CapabilityStage({ capabilities, controlLabel, tabsLabel }: { capabilities: readonly Capability[]; controlLabel: string; tabsLabel: string }) {
  const [active, setActive] = useState(0)
  const capability = capabilities[active]

  return (
    <div className="stage-content">
      <div className="stage-message" key={capability.title} aria-live="polite">
        <span className="stage-index">0{active + 1} / 0{capabilities.length}</span>
        <h2>{capability.title}</h2>
        <p>{capability.detail}</p>
      </div>
      <div className="capability-control">
        <span className="control-label">{controlLabel}</span>
        <div className="capability-tabs" role="tablist" aria-label={tabsLabel}>
          {capabilities.map((item, index) => (
            <button key={item.label} type="button" role="tab" aria-selected={active === index} className={active === index ? 'capability-tab active' : 'capability-tab'} onClick={() => setActive(index)}>
              {item.label}<ArrowUpRight aria-hidden="true" />
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
