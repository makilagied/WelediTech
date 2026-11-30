import {
  Blocks,
  CloudCog,
  Compass,
  CreditCard,
  Globe,
  Landmark,
  LayoutDashboard,
  LifeBuoy,
  MessageSquareText,
  PenTool,
  RefreshCw,
  Smartphone,
  Sparkles,
  TrendingUp,
  Waypoints,
  type LucideIcon,
} from 'lucide-react'
import type { ServiceGroupId, ServiceSlug } from '@/content/types'

export const serviceGroupIcons: Record<ServiceGroupId, LucideIcon> = {
  build: Blocks,
  connect: Waypoints,
  grow: TrendingUp,
}

export const serviceIcons: Record<ServiceSlug, LucideIcon> = {
  'web-development': Globe,
  'mobile-app-development': Smartphone,
  'custom-business-systems': LayoutDashboard,
  'ui-ux-design': PenTool,
  'payment-integration': CreditCard,
  'ussd-sms': MessageSquareText,
  'government-integrations': Landmark,
  'cloud-devops': CloudCog,
  'ai-data-analytics': Sparkles,
  'system-modernization': RefreshCw,
  'it-consulting': Compass,
  'maintenance-support': LifeBuoy,
}
