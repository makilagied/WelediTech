import type { Locale } from '@/lib/i18n'

/**
 * EN / SW toggle. Plain links on purpose: each language has its own root layout,
 * so switching is always a full page load.
 */
export function LanguageSwitch({ current, hrefs, label }: { current: Locale; hrefs: Record<Locale, string>; label: string }) {
  return (
    <div className="lang-switch" role="group" aria-label={label}>
      <a href={hrefs.en} hrefLang="en" lang="en" aria-current={current === 'en' ? 'true' : undefined}>EN<span className="sr-only"> English</span></a>
      <a href={hrefs.sw} hrefLang="sw" lang="sw" aria-current={current === 'sw' ? 'true' : undefined}>SW<span className="sr-only"> Kiswahili</span></a>
    </div>
  )
}
