import type { Locale } from '@/lib/i18n'

/**
 * EN / SW toggle. Plain links on purpose: each language has its own root layout,
 * so switching is always a full page load.
 */
export function LanguageSwitch({ current, hrefs, label }: { current: Locale; hrefs: Record<Locale, string>; label: string }) {
  return (
    <div className="lang-switch" role="group" aria-label={label}>
      <a href={hrefs.en} hrefLang="en" lang="en" aria-label="English" aria-current={current === 'en' ? 'true' : undefined}>EN</a>
      <a href={hrefs.sw} hrefLang="sw" lang="sw" aria-label="Kiswahili" aria-current={current === 'sw' ? 'true' : undefined}>SW</a>
    </div>
  )
}
