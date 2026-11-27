import type { Metadata } from 'next'
import { NotFoundPage } from '@/components/pages/not-found-page'
import { getDictionary } from '@/content'

export const metadata: Metadata = { title: getDictionary('sw').common.notFound.metaTitle }

export default function NotFound() {
  return <NotFoundPage locale="sw" />
}
