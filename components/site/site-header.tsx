'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { WelediLogo } from '@/components/weledi-logo'
import { LanguageSwitch } from '@/components/site/language-switch'
import type { Dictionary } from '@/content/types'
import { localePath, type Locale } from '@/lib/i18n'

type Props = {
  locale: Locale
  /** Locale-free path of the current page, e.g. '/about'. */
  path: string
  nav: Dictionary['common']['nav']
  languageLabel: string
  languageHrefs: Record<Locale, string>
}

export function SiteHeader({ locale, path, nav, languageLabel, languageHrefs }: Props) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  // Sticky header: fade in the frosted backdrop once the page is scrolled.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const home = localePath(locale)
  const links = [
    { href: `${home}#capabilities`, label: nav.services, current: false },
    { href: `${home}#approach`, label: nav.approach, current: false },
    { href: localePath(locale, '/about'), label: nav.about, current: path === '/about' },
  ]
  const closeMenu = () => setMenuOpen(false)

  return (
    <header className={scrolled ? 'site-header is-scrolled' : 'site-header'}>
      <WelediLogo href={home} label={nav.home} />
      <button className="menu-toggle" type="button" aria-label={menuOpen ? nav.closeMenu : nav.openMenu} aria-expanded={menuOpen} aria-controls="site-nav" onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
      </button>
      <nav id="site-nav" className={menuOpen ? 'main-nav nav-open' : 'main-nav'} aria-label={nav.label}>
        {links.map((link) => (
          <Link key={link.href} href={link.href} onClick={closeMenu} aria-current={link.current ? 'page' : undefined}>{link.label}</Link>
        ))}
        <Link className="nav-contact" href={localePath(locale, '/contact')} onClick={closeMenu} aria-current={path === '/contact' ? 'page' : undefined}>
          {nav.cta} <ArrowUpRight aria-hidden="true" />
        </Link>
        <LanguageSwitch current={locale} hrefs={languageHrefs} label={languageLabel} />
      </nav>
    </header>
  )
}
