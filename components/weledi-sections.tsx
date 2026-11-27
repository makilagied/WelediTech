'use client'

import { useEffect } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  Blocks,
  CloudCog,
  Code2,
  Database,
  Lightbulb,
  RefreshCw,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'

const services = [
  {
    number: '01',
    icon: Code2,
    title: 'Custom software',
    description: 'Purpose-built web applications and digital products shaped around the way your business really works.',
    tags: ['Product engineering', 'Web applications'],
  },
  {
    number: '02',
    icon: CloudCog,
    title: 'Cloud platforms',
    description: 'Secure, dependable cloud foundations that make it easier to scale, ship, and evolve with confidence.',
    tags: ['Cloud architecture', 'Platform engineering'],
  },
  {
    number: '03',
    icon: Sparkles,
    title: 'Applied intelligence',
    description: 'Thoughtful AI and data capabilities, built around meaningful work instead of novelty for its own sake.',
    tags: ['AI integration', 'Data systems'],
  },
  {
    number: '04',
    icon: RefreshCw,
    title: 'Modernization',
    description: 'A clear path from aging systems to maintainable technology, with business continuity in mind.',
    tags: ['System renewal', 'Technical direction'],
  },
]

const steps = [
  { number: '01', title: 'Understand', description: 'Start with your people, your goals, and the real constraints around the problem.' },
  { number: '02', title: 'Shape', description: 'Agree on a clear direction, a workable plan, and the right technical foundations.' },
  { number: '03', title: 'Engineer', description: 'Build in focused increments, sharing progress early and making decisions together.' },
  { number: '04', title: 'Evolve', description: 'Launch with care, learn from use, and keep improving what matters.' },
]

const workThemes = [
  { icon: Blocks, label: 'Digital products', detail: 'Bring a new product from a promising idea to a dependable experience.' },
  { icon: Database, label: 'Connected platforms', detail: 'Make essential services and data work together with less friction.' },
  { icon: Lightbulb, label: 'Intelligent operations', detail: 'Use automation and AI to make complex work clearer and more useful.' },
]

const principles = [
  { icon: ShieldCheck, title: 'Built for trust', description: 'Security, reliability, and accessibility are part of the work from day one.' },
  { icon: Code2, title: 'Craft over theater', description: 'We value sound engineering, clear communication, and progress you can see.' },
  { icon: RefreshCw, title: 'Made to keep moving', description: 'Good software stays understandable and adaptable long after launch.' },
]

export function WelediSections() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return

    const sections = document.querySelectorAll<HTMLElement>('.scroll-reveal')
    if (!sections.length) return

    document.documentElement.classList.add('motion-ready')
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -36px 0px' })

    sections.forEach((section) => observer.observe(section))
    return () => {
      observer.disconnect()
      document.documentElement.classList.remove('motion-ready')
    }
  }, [])

  return (
    <>
      <section className="content-section capabilities-section scroll-reveal" id="capabilities" aria-labelledby="capabilities-title">
        <div className="section-heading">
          <div>
            <span className="section-kicker"><i /> WHAT WE DO</span>
            <h2 id="capabilities-title">The right technology.<br /><span>For the right reason.</span></h2>
          </div>
          <p>We bring product thinking and engineering together to solve the problems that matter to your business.</p>
        </div>
        <div className="service-grid">
          {services.map(({ number, icon: Icon, title, description, tags }) => (
            <article className="service-card" key={number}>
              <div className="service-card-top"><span className="service-icon"><Icon aria-hidden="true" /></span><span className="service-number">{number}</span></div>
              <h3>{title}</h3>
              <p>{description}</p>
              <div className="service-tags">{tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
            </article>
          ))}
        </div>
      </section>

      <section className="approach-section scroll-reveal" id="approach" aria-labelledby="approach-title">
        <div className="approach-intro">
          <span className="section-kicker"><i /> HOW WE WORK</span>
          <h2 id="approach-title">Clear thinking.<br />Steady progress.</h2>
          <p>Good outcomes come from working closely, making smart decisions, and staying focused on the result.</p>
          <a className="section-link" href="#contact">Start a conversation <ArrowUpRight aria-hidden="true" /></a>
        </div>
        <div className="approach-steps">
          {steps.map((step) => (
            <article className="approach-step" key={step.number}>
              <span className="approach-number">{step.number}</span>
              <div><h3>{step.title}</h3><p>{step.description}</p></div>
              <ArrowRight className="step-arrow" aria-hidden="true" />
            </article>
          ))}
        </div>
      </section>

      <section className="work-section scroll-reveal" id="work" aria-labelledby="work-title">
        <div className="work-copy">
          <span className="section-kicker section-kicker-light"><i /> WHERE WE MAKE A DIFFERENCE</span>
          <h2 id="work-title">Complexity is a good place to start.</h2>
          <p>Every organization has a moment when its technology needs to catch up with its ambition. We help make that next step tangible.</p>
          <a className="work-link" href="#contact">Talk through a challenge <ArrowUpRight aria-hidden="true" /></a>
        </div>
        <div className="work-list">
          {workThemes.map(({ icon: Icon, label, detail }, index) => (
            <article className="work-row" key={label}>
              <span className="work-row-icon"><Icon aria-hidden="true" /></span>
              <div><span className="work-row-index">0{index + 1} / OPPORTUNITY</span><h3>{label}</h3><p>{detail}</p></div>
              <ArrowUpRight className="work-row-arrow" aria-hidden="true" />
            </article>
          ))}
          <div className="work-diagram" aria-hidden="true"><span /><i /><b /><em /></div>
        </div>
      </section>

      <section className="principles-section scroll-reveal" id="principles" aria-labelledby="principles-title">
        <div className="principles-heading">
          <span className="section-kicker"><i /> THE WELEDI DIFFERENCE</span>
          <h2 id="principles-title">A partner in the work.<br /><span>Accountable to the outcome.</span></h2>
          <p>We bring care and rigor to every stage, from the first conversation to the systems people rely on every day.</p>
        </div>
        <div className="principles-grid">
          {principles.map(({ icon: Icon, title, description }, index) => (
            <article className="principle-card" key={title}>
              <span className="principle-icon"><Icon aria-hidden="true" /></span>
              <span className="principle-number">0{index + 1}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="contact-section scroll-reveal" id="contact" aria-labelledby="contact-title">
        <div className="contact-glow" aria-hidden="true" />
        <div className="contact-content">
          <span className="section-kicker section-kicker-light"><i /> HAVE A CHALLENGE IN MIND?</span>
          <h2 id="contact-title">Let&apos;s make<br />something matter.</h2>
          <p>Tell us where you want to go. We&apos;ll help you work out what it takes to get there.</p>
          <a className="contact-button" href="mailto:hello@weleditech.com">Talk to our team <ArrowUpRight aria-hidden="true" /></a>
        </div>
        <div className="contact-aside"><span>GOOD WORK STARTS WITH A CONVERSATION</span><a href="mailto:hello@weleditech.com">hello@weleditech.com</a><span className="contact-orbit" aria-hidden="true" /></div>
      </section>

      <footer className="site-footer">
        <a className="footer-brand" href="#top" aria-label="Weledi Tech home"><span className="brand-mark">w<span>.</span></span><span>weledi<span className="brand-light">tech</span></span></a>
        <span className="footer-note">Thoughtful software. Built to move you forward.</span>
        <div className="footer-links"><a href="#capabilities">Capabilities</a><a href="#approach">Our approach</a><a href="#contact">Contact</a></div>
        <span className="footer-copyright">© {new Date().getFullYear()} Weledi Tech</span>
      </footer>
    </>
  )
}
