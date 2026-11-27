/**
 * Company facts used across the site: header, footer, contact page and search-engine structured data.
 *
 * Anything left as `null` or empty is simply not shown. Fill these in as soon as they are confirmed;
 * the contact page, footer and Google structured data pick them up automatically.
 */
export const site = {
  name: 'Weledi Tech',
  url: 'https://weleditech.com',
  email: 'hello@weleditech.com',
  /** Display format, e.g. '+255 712 345 678'. */
  phone: null as string | null,
  /** Digits only, international format without '+', e.g. '255712345678'. Enables the WhatsApp buttons. */
  whatsapp: null as string | null,
  /** Office address, e.g. { street: 'Plot 12, Example Road', city: 'Dar es Salaam', country: 'Tanzania' }. */
  address: null as { street: string; city: string; country: string } | null,
  /** Public profiles, e.g. { label: 'LinkedIn', href: 'https://www.linkedin.com/company/...' }. */
  socials: [] as { label: string; href: string }[],
  /** Country the business serves, used in structured data for local search. */
  areaServed: 'Tanzania',
}

export function absoluteUrl(path: string): string {
  return new URL(path, site.url).toString()
}

export function telHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, '')}`
}

export function whatsappHref(number: string, text?: string): string {
  return `https://wa.me/${number}${text ? `?text=${encodeURIComponent(text)}` : ''}`
}
