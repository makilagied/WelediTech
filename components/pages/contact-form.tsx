'use client'

import { useEffect, useRef, useState, type FormEvent } from 'react'
import { ArrowUpRight, MessageCircle } from 'lucide-react'
import type { Dictionary } from '@/content/types'

type Service = { slug: string; name: string }

type Props = {
  labels: Dictionary['contact']['form']
  /** Services grouped as on the site (Build / Connect / Grow), shown as <optgroup>s. */
  groups: { name: string; services: Service[] }[]
  email: string
  /** wa.me number; the WhatsApp button only appears when this is set in lib/site.ts. */
  whatsapp: string | null
  privacyHref: string
}

/**
 * Enquiry form without a backend: it composes the message and hands it to the visitor's
 * email app (or WhatsApp). Swap handleSubmit for a server action once a mail service is chosen.
 */
export function ContactForm({ labels, groups, email, whatsapp, privacyHref }: Props) {
  const [sent, setSent] = useState(false)
  const serviceSelect = useRef<HTMLSelectElement>(null)
  const services = groups.flatMap((group) => group.services)

  // Service pages link here with ?service=<slug>; preselect it.
  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get('service')
    if (requested && serviceSelect.current && groups.some((group) => group.services.some((service) => service.slug === requested))) {
      serviceSelect.current.value = requested
    }
  }, [groups])

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const field = (key: string) => String(data.get(key) ?? '').trim()

    const serviceSlug = field('service')
    const serviceName = services.find((service) => service.slug === serviceSlug)?.name ?? (serviceSlug === 'other' ? labels.other : '')
    const details = [
      `${labels.bodyLabels.name}: ${field('name')}`,
      field('organization') && `${labels.bodyLabels.organization}: ${field('organization')}`,
      `${labels.bodyLabels.email}: ${field('email')}`,
      field('phone') && `${labels.bodyLabels.phone}: ${field('phone')}`,
      serviceName && `${labels.bodyLabels.service}: ${serviceName}`,
    ].filter(Boolean).join('\n')
    const subject = `${labels.subject} ${field('name')}`
    const body = `${details}\n\n${field('message')}`

    const submitter = (event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null
    if (submitter?.value === 'whatsapp' && whatsapp) {
      window.open(`https://wa.me/${whatsapp}?text=${encodeURIComponent(`${subject}\n\n${body}`)}`, '_blank', 'noopener,noreferrer')
      return
    }
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  return (
    <form className="enquiry-form" onSubmit={handleSubmit}>
      <h2 className="form-title">{labels.title}</h2>
      <div className="form-grid">
        <label className="form-field">
          <span>{labels.name}</span>
          <input name="name" type="text" autoComplete="name" required />
        </label>
        <label className="form-field">
          <span>{labels.organization}</span>
          <input name="organization" type="text" autoComplete="organization" />
        </label>
        <label className="form-field">
          <span>{labels.email}</span>
          <input name="email" type="email" autoComplete="email" required />
        </label>
        <label className="form-field">
          <span>{labels.phone}</span>
          <input name="phone" type="tel" autoComplete="tel" />
        </label>
        <label className="form-field form-field-full">
          <span>{labels.service}</span>
          <select name="service" ref={serviceSelect} defaultValue="">
            <option value="" disabled>{labels.servicePlaceholder}</option>
            {groups.map((group) => (
              <optgroup key={group.name} label={group.name}>
                {group.services.map((service) => <option key={service.slug} value={service.slug}>{service.name}</option>)}
              </optgroup>
            ))}
            <option value="other">{labels.other}</option>
          </select>
        </label>
        <label className="form-field form-field-full">
          <span>{labels.message}</span>
          <textarea name="message" rows={6} required />
        </label>
      </div>
      <div className="form-actions">
        <button className="button-primary" type="submit" value="email">{labels.submit} <ArrowUpRight aria-hidden="true" /></button>
        {whatsapp && <button className="button-secondary" type="submit" value="whatsapp"><MessageCircle aria-hidden="true" /> {labels.submitWhatsapp}</button>}
      </div>
      <p className="form-note" aria-live="polite">
        {sent ? <>{labels.sent} <a href={`mailto:${email}`}>{email}</a>.</> : <>{labels.note} <a href={privacyHref}>{labels.privacyLink}</a>.</>}
      </p>
    </form>
  )
}
