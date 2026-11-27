import { Analytics } from '@vercel/analytics/next'
import { JsonLd } from '@/components/site/json-ld'
import type { Locale } from '@/lib/i18n'
import { organizationJsonLd } from '@/lib/structured-data'

/** The <html> document shared by the English and Swahili root layouts. */
export function RootDocument({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return (
    <html lang={locale}>
      <body className="antialiased">
        {children}
        <JsonLd data={organizationJsonLd(locale)} />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
