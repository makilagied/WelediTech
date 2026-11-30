import type { Locale } from '@/lib/i18n'
import { en } from './en'
import { sw } from './sw'
import { serviceGroupOf, serviceGroups, serviceSlugs, type Dictionary, type ServiceGroupId, type ServiceSlug } from './types'

const dictionaries: Record<Locale, Dictionary> = { en, sw }

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale]
}

export function isServiceSlug(value: string): value is ServiceSlug {
  return (serviceSlugs as readonly string[]).includes(value)
}

export { serviceGroupOf, serviceGroups, serviceSlugs }
export type { Dictionary, ServiceGroupId, ServiceSlug }
