import type { Locale } from '@/lib/i18n'
import { en } from './en'
import { sw } from './sw'
import { serviceSlugs, type Dictionary, type ServiceSlug } from './types'

const dictionaries: Record<Locale, Dictionary> = { en, sw }

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale]
}

export function isServiceSlug(value: string): value is ServiceSlug {
  return (serviceSlugs as readonly string[]).includes(value)
}

export { serviceSlugs }
export type { Dictionary, ServiceSlug }
