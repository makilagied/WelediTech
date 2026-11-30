import { PrivacyPage, privacyMetadata } from '@/components/pages/privacy-page'

export const metadata = privacyMetadata('sw')

export default function Page() {
  return <PrivacyPage locale="sw" />
}
