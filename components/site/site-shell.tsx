import { ScrollReveal } from '@/components/site/scroll-reveal'
import { SiteFooter } from '@/components/site/site-footer'
import { SiteHeader } from '@/components/site/site-header'
import { getDictionary } from '@/content'
import { languageHrefs, type Locale } from '@/lib/i18n'

/** Page frame shared by every page: skip link, sticky header, main content, footer. */
export function SiteShell({ locale, path, children }: { locale: Locale; path: string; children: React.ReactNode }) {
  const { common } = getDictionary(locale)
  const hrefs = languageHrefs(path)

  return (
    <div className="weledi-shell" id="top">
      <a className="skip-link" href="#main">{common.skipToContent}</a>
      <SiteHeader locale={locale} path={path} nav={common.nav} languageLabel={common.language.label} languageHrefs={hrefs} />
      <main id="main">{children}</main>
      <SiteFooter locale={locale} languageHrefs={hrefs} />
      <ScrollReveal />
    </div>
  )
}
