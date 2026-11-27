import type { Metadata, Viewport } from 'next'
import '../globals.css'
import { RootDocument } from '@/components/site/root-document'
import { rootMetadata, siteViewport } from '@/lib/metadata'

// Root layout for the English site (served at the root: /, /about, /services/...).
export const metadata: Metadata = rootMetadata('en')
export const viewport: Viewport = siteViewport

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return <RootDocument locale="en">{children}</RootDocument>
}
