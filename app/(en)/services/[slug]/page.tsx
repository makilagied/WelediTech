import { notFound } from 'next/navigation'
import { ServicePage, serviceMetadata, serviceStaticParams } from '@/components/pages/service-page'
import { isServiceSlug } from '@/content'

type Props = { params: Promise<{ slug: string }> }

// Only the four known services exist; anything else is a 404.
export const dynamicParams = false

export function generateStaticParams() {
  return serviceStaticParams()
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  return isServiceSlug(slug) ? serviceMetadata('en', slug) : {}
}

export default async function Page({ params }: Props) {
  const { slug } = await params
  if (!isServiceSlug(slug)) notFound()
  return <ServicePage locale="en" slug={slug} />
}
