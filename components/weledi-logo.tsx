import Link from 'next/link'

// Weledi Tech logo: the "converge" mark (many paths resolving into one point)
// plus the wordmark. Keep the mark geometry in sync with public/icon.svg.
export function WelediLogo({ href = '/', label = 'Weledi Tech home', className = 'brand' }: { href?: string; label?: string; className?: string }) {
  return (
    // The visible wordmark is the link's name; the hidden label adds context ("…home") for screen readers.
    <Link className={className} href={href}>
      <svg className="brand-mark" viewBox="0 0 180 180" fill="none" aria-hidden="true" focusable="false">
        <circle cx="90" cy="90" r="90" fill="#3459db" />
        <g stroke="#ffffff" strokeWidth="12" strokeLinecap="round">
          <path d="M38 90h74" />
          <path d="M42 54c40 0 46 36 70 36" />
          <path d="M42 126c40 0 46-36 70-36" />
        </g>
        <circle cx="134" cy="90" r="12" fill="#8bd9f7" />
      </svg>
      <span>weledi<span className="brand-light">tech</span></span>
      <span className="sr-only">, {label}</span>
    </Link>
  )
}
