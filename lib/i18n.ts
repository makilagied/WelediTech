export const locales = ['en', 'sw'] as const
export type Locale = (typeof locales)[number]

/**
 * URL for a page in a given locale. English lives at the root, Swahili under /sw.
 * `path` is the locale-free page path, e.g. '/', '/about', '/services/custom-software'.
 */
export function localePath(locale: Locale, path = '/'): string {
  if (locale === 'en') return path
  return path === '/' ? '/sw' : `/sw${path}`
}

/** Hrefs for the same page in every locale, used by the language switch and hreflang tags. */
export function languageHrefs(path: string): Record<Locale, string> {
  return { en: localePath('en', path), sw: localePath('sw', path) }
}
