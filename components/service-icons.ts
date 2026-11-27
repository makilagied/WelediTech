import { CloudCog, Code2, RefreshCw, Sparkles, type LucideIcon } from 'lucide-react'
import type { ServiceSlug } from '@/content/types'

export const serviceIcons: Record<ServiceSlug, LucideIcon> = {
  'custom-software': Code2,
  'cloud-platforms': CloudCog,
  'applied-intelligence': Sparkles,
  modernization: RefreshCw,
}
