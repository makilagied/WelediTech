import { AboutPage, aboutMetadata } from '@/components/pages/about-page'

export const metadata = aboutMetadata('sw')

export default function Page() {
  return <AboutPage locale="sw" />
}
