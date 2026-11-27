'use client'

import { useState } from 'react'
import { ArrowRight, ArrowUpRight, Menu, X } from 'lucide-react'
import { WelediSections } from '@/components/weledi-sections'

const capabilities = [
  { label: 'Engineering', title: 'Software, built to move business forward.', detail: 'From first principles to systems at scale.' },
  { label: 'Cloud platforms', title: 'A stronger foundation for what comes next.', detail: 'Resilient platforms, ready for real-world demand.' },
  { label: 'Applied intelligence', title: 'Make complexity work in your favor.', detail: 'Useful intelligence, integrated where it matters.' },
]

export function WelediHero() {
  const [activeCapability, setActiveCapability] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)
  const capability = capabilities[activeCapability]

  return (
    <main className="weledi-shell" id="top">
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Weledi Tech home"><span className="brand-mark">w<span>.</span></span><span>weledi<span className="brand-light">tech</span></span></a>
        <button className="menu-toggle" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? 'main-nav nav-open' : 'main-nav'} aria-label="Main navigation">
          <a href="#capabilities" onClick={() => setMenuOpen(false)}>Capabilities</a><a href="#work" onClick={() => setMenuOpen(false)}>Our work</a><a href="#principles" onClick={() => setMenuOpen(false)}>Why Weledi</a>
          <a className="nav-contact" href="#contact" onClick={() => setMenuOpen(false)}>Talk to our team <ArrowUpRight aria-hidden="true" /></a>
        </nav>
      </header>

      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-intro">
          <div className="hero-title-block">
            <div className="eyebrow"><span className="status-pulse" /> SOFTWARE ENGINEERING, WITH INTENT</div>
            <h1 id="hero-title">Software that<br /><span>sets the pace.</span></h1>
          </div>
          <div className="hero-aside">
            <p className="hero-description">We build the digital foundations ambitious businesses need to move forward. Clarity, craft, and confidence in every line of code.</p>
            <a className="button-primary" href="mailto:hello@weleditech.com">Build with Weledi <ArrowUpRight aria-hidden="true" /></a>
            <a className="text-link" href="#capabilities">See how we work <ArrowRight aria-hidden="true" /></a>
          </div>
        </div>

        <div className="system-stage" id="systems" aria-label="Weledi Tech software systems overview">
          <img className="system-art" src="/weledi-systems.png" alt="A luminous, interconnected digital architecture forming a sweeping systems landscape" />
          <div className="stage-shade" aria-hidden="true" />
          <div className="stage-topline"><span><i /> WELEDI / SYSTEMS</span><span>ENGINEERED FOR WHAT&apos;S NEXT</span></div>
          <div className="stage-content">
            <div className="stage-message" key={capability.title} aria-live="polite"><span className="stage-index">0{activeCapability + 1} / 03</span><h2>{capability.title}</h2><p>{capability.detail}</p></div>
            <div className="capability-control"><span className="control-label">EXPLORE OUR CAPABILITIES</span><div className="capability-tabs" role="tablist" aria-label="Weledi Tech capabilities">{capabilities.map((item, index) => <button key={item.label} role="tab" aria-selected={activeCapability === index} className={activeCapability === index ? 'capability-tab active' : 'capability-tab'} onClick={() => setActiveCapability(index)}>{item.label}<ArrowUpRight aria-hidden="true" /></button>)}</div></div>
          </div>
        </div>
      </section>

      <section className="proof-rail" aria-label="Our principles"><span>BUILT FOR COMPLEXITY</span><span>DESIGNED FOR SCALE</span><span>MADE TO LAST</span><a href="#approach">Meet your engineering partner <ArrowUpRight aria-hidden="true" /></a></section>
      <WelediSections />
    </main>
  )
}
