import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import './globals.css'
import { WelediLogo } from '@/components/weledi-logo'
import { getDictionary } from '@/content'
import { fontVariables } from '@/lib/fonts'

// 404 for URLs that match no route at all. With two root layouts (English and Swahili) there is
// no single layout to build it from, so this page brings its own <html> (needs experimental.globalNotFound).
export const metadata: Metadata = {
  title: getDictionary('en').common.notFound.metaTitle,
  description: getDictionary('en').common.notFound.body,
}

export default function GlobalNotFound() {
  const en = getDictionary('en').common.notFound
  const sw = getDictionary('sw').common.notFound

  return (
    <html lang="en" className={fontVariables}>
      <body className="antialiased">
        <div className="weledi-shell">
          <header className="site-header"><WelediLogo /></header>
          <main className="not-found-page" aria-labelledby="not-found-title">
            <span className="section-kicker"><i /> 404</span>
            <h1 id="not-found-title">{en.title}</h1>
            <p>{en.body}</p>
            <p className="not-found-alt" lang="sw">{sw.title} {sw.body}</p>
            <div className="not-found-actions">
              <Link className="button-primary" href="/">{en.home} <ArrowUpRight aria-hidden="true" /></Link>
              <Link className="text-link" href="/sw" lang="sw">{sw.home}</Link>
            </div>
          </main>
        </div>
      </body>
    </html>
  )
}
