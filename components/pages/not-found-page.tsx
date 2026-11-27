import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { SiteShell } from '@/components/site/site-shell'
import { getDictionary } from '@/content'
import { localePath, type Locale } from '@/lib/i18n'

/** 404 content for pages inside a language (e.g. an unknown service slug). */
export function NotFoundPage({ locale }: { locale: Locale }) {
  const { notFound } = getDictionary(locale).common

  return (
    <SiteShell locale={locale} path="/">
      <section className="not-found-page" aria-labelledby="not-found-title">
        <span className="section-kicker"><i /> 404</span>
        <h1 id="not-found-title">{notFound.title}</h1>
        <p>{notFound.body}</p>
        <div className="not-found-actions">
          <Link className="button-primary" href={localePath(locale)}>{notFound.home} <ArrowUpRight aria-hidden="true" /></Link>
          <Link className="text-link" href={localePath(locale, '/contact')}>{notFound.contact}</Link>
        </div>
      </section>
    </SiteShell>
  )
}
