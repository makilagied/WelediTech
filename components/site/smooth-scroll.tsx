'use client'

import { useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

/**
 * Smooth, eased wheel/trackpad scrolling (Lenis). It drives the native scroll position, so the sticky
 * header and scroll-reveal observers keep working. Touch scrolling stays native, and Lenis turns itself
 * off for prefers-reduced-motion.
 *
 * Anchor links (#section) are handled here rather than by Lenis or the browser: sections that are
 * mid-animation are shifted by `transform`, which getBoundingClientRect (and so scrollIntoView) includes.
 * We measure the layout position with offsetTop, which ignores transforms, so targets always land
 * exactly under the sticky header (html scroll-padding-top).
 */
export function SmoothScroll() {
  const lenisRef = useRef<Lenis | null>(null)
  const pathname = usePathname()

  useEffect(() => {
    const lenis = new Lenis({ autoRaf: true, lerp: 0.1, stopInertiaOnNavigate: true })
    lenisRef.current = lenis

    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      const link = (event.target as Element | null)?.closest?.('a[href*="#"]') as HTMLAnchorElement | null
      if (!link || link.target === '_blank') return
      const url = new URL(link.href)
      if (url.origin !== location.origin || url.pathname !== location.pathname || !url.hash) return
      const target = findTarget(url.hash)
      if (!target) return
      // Stop the browser jump and Next.js <Link> (it skips default-prevented clicks); keep the URL in sync.
      event.preventDefault()
      history.replaceState(history.state, '', url.hash)
      lenis.scrollTo(targetY(target))
    }
    document.addEventListener('click', onClick, true)

    return () => {
      document.removeEventListener('click', onClick, true)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  // Arriving on a page with #section (e.g. /#approach from another page): correct the position.
  useEffect(() => {
    if (!location.hash) return
    const frame = requestAnimationFrame(() => {
      const target = findTarget(location.hash)
      if (target) lenisRef.current?.scrollTo(targetY(target), { immediate: true })
    })
    return () => cancelAnimationFrame(frame)
  }, [pathname])

  return null
}

function findTarget(hash: string): HTMLElement | null {
  const id = decodeURIComponent(hash.slice(1))
  return id ? document.getElementById(id) : null
}

/** Document Y of an element's layout box (ignores transforms) minus the sticky-header padding. */
function targetY(element: HTMLElement): number {
  let y = 0
  for (let node: HTMLElement | null = element; node; node = node.offsetParent as HTMLElement | null) y += node.offsetTop
  const padding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0
  return Math.max(0, y - padding)
}
