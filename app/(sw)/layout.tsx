import type { Metadata, Viewport } from 'next'
import '../globals.css'
import { RootDocument } from '@/components/site/root-document'
import { rootMetadata, siteViewport } from '@/lib/metadata'

// Root layout for the Swahili site (served under /sw), so <html lang="sw"> is correct.
export const metadata: Metadata = rootMetadata('sw')
export const viewport: Viewport = siteViewport

export default function SwahiliLayout({ children }: { children: React.ReactNode }) {
  return <RootDocument locale="sw">{children}</RootDocument>
}
