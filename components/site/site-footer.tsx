import Link from 'next/link'
import { WelediLogo } from '@/components/weledi-logo'
import { LanguageSwitch } from '@/components/site/language-switch'
import { getDictionary, serviceGroups } from '@/content'
import { localePath, type Locale } from '@/lib/i18n'
import { site, telHref, whatsappHref } from '@/lib/site'

export function SiteFooter({ locale, languageHrefs }: { locale: Locale; languageHrefs: Record<Locale, string> }) {
  const dict = getDictionary(locale)
  const { footer, nav, language } = dict.common

  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div className="footer-intro">
          <WelediLogo className="footer-brand" href={localePath(locale)} label={nav.home} />
          <p className="footer-note">{footer.note}</p>
        </div>
        <div className="footer-cols">
          {serviceGroups.map((group) => (
            <div key={group.id}>
              <h2 className="footer-title">{dict.serviceGroups[group.id].name}</h2>
              <ul>
                {group.services.map((slug) => (
                  <li key={slug}><Link href={localePath(locale, `/services/${slug}`)}>{dict.services[slug].name}</Link></li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <h2 className="footer-title">{footer.companyTitle}</h2>
            <ul>
              <li><Link href={localePath(locale, '/about')}>{nav.about}</Link></li>
              <li><Link href={`${localePath(locale)}#approach`}>{nav.approach}</Link></li>
              <li><Link href={localePath(locale, '/contact')}>{nav.cta}</Link></li>
              <li><Link href={localePath(locale, '/privacy')}>{footer.privacy}</Link></li>
            </ul>
          </div>
          <div>
            <h2 className="footer-title">{footer.contactTitle}</h2>
            <ul>
              <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
              {site.phone && <li><a href={telHref(site.phone)}>{site.phone}</a></li>}
              {site.whatsapp && <li><a href={whatsappHref(site.whatsapp)} target="_blank" rel="noopener noreferrer">WhatsApp</a></li>}
              {site.address && <li>{site.address.city}, {site.address.country}</li>}
              {site.socials.map((social) => (
                <li key={social.href}><a href={social.href} target="_blank" rel="noopener noreferrer">{social.label}</a></li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <span className="footer-copyright">© {new Date().getFullYear()} {site.name}. {footer.rights}</span>
        <LanguageSwitch current={locale} hrefs={languageHrefs} label={language.label} />
      </div>
    </footer>
  )
}
