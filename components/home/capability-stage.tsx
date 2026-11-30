'use client'

import { useEffect, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'

type Capability = { label: string; title: string; detail: string }

/** How long each slide stays up before moving to the next (keep in sync with .capability-tab::after). */
const SLIDE_MS = 6000

/**
 * Interactive message + tabs over the hero artwork. Slides advance on their own; rotation pauses while
 * the pointer is over the panel or a tab has focus, restarts from the clicked tab, and is off entirely
 * for prefers-reduced-motion.
 */
export function CapabilityStage({ capabilities, controlLabel, tabsLabel }: { capabilities: readonly Capability[]; controlLabel: string; tabsLabel: string }) {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [autoplay, setAutoplay] = useState(false)
  const capability = capabilities[active]

  useEffect(() => {
    setAutoplay(!window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  }, [])

  useEffect(() => {
    if (!autoplay || paused) return
    const timer = window.setTimeout(() => setActive((current) => (current + 1) % capabilities.length), SLIDE_MS)
    return () => window.clearTimeout(timer)
  }, [active, autoplay, paused, capabilities.length])

  return (
    <div
      className={`stage-content${autoplay && !paused ? ' is-autoplay' : ''}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="stage-message" key={capability.title} aria-live={autoplay && !paused ? 'off' : 'polite'}>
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
