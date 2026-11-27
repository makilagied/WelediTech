'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

/**
 * Fades `.scroll-reveal` sections in as they enter the viewport. Content is only hidden once
 * `motion-ready` is on <html>, so it stays visible without JS or with reduced motion.
 * Re-runs on navigation so newly rendered pages are observed too.
 */
export function ScrollReveal() {
  const pathname = usePathname()

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return

    const sections = document.querySelectorAll<HTMLElement>('.scroll-reveal:not(.is-visible)')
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
  }, [pathname])

  return null
}
