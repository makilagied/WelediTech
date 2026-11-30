import { Analytics } from '@vercel/analytics/next'
import { JsonLd } from '@/components/site/json-ld'
import { SmoothScroll } from '@/components/site/smooth-scroll'
import { fontVariables } from '@/lib/fonts'
import type { Locale } from '@/lib/i18n'
import { organizationJsonLd } from '@/lib/structured-data'

/** The <html> document shared by the English and Swahili root layouts. */
export function RootDocument({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return (
    <html lang={locale} className={fontVariables}>
      <body className="antialiased">
        {children}
        <SmoothScroll />
        <JsonLd data={organizationJsonLd(locale)} />
        {/* Vercel Analytics only works when hosted on Vercel (VERCEL=1 at build); elsewhere its script would 404. */}
        {process.env.VERCEL === '1' && <Analytics />}
      </body>
    </html>
  )
}
