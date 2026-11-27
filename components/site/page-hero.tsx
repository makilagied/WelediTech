import Link from 'next/link'
import type { TitleLines } from '@/content/types'

export type Crumb = { label: string; href?: string }

/** Opening block for inner pages: breadcrumb, two-line title and an intro with optional actions. */
export function PageHero({ breadcrumbLabel, crumbs, titleLines, intro, children }: {
  breadcrumbLabel: string
  crumbs: Crumb[]
  titleLines: TitleLines
  intro: string
  children?: React.ReactNode
}) {
  return (
    <section className="page-hero" aria-labelledby="page-title">
      <div className="page-hero-main">
        <nav aria-label={breadcrumbLabel}>
          <ol className="breadcrumb">
            {crumbs.map((crumb) => (
              <li key={crumb.label}>{crumb.href ? <Link href={crumb.href}>{crumb.label}</Link> : <span aria-current="page">{crumb.label}</span>}</li>
            ))}
          </ol>
        </nav>
        <h1 id="page-title">{titleLines[0]}<br /><span>{titleLines[1]}</span></h1>
      </div>
      <div className="page-hero-aside">
        <p>{intro}</p>
        {children}
      </div>
    </section>
  )
}
