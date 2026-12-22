import type { Metadata } from 'next'
import { buildMetadata } from '@/lib/seo'
import { HomePage } from '@/components/home/HomePage'

export const revalidate = 300

export const metadata: Metadata = buildMetadata({
  title: 'TechParadice | حلول رقمية لنمو الأعمال',
  description:
    'نطوّر المواقع والمنتجات الرقمية، ونعزّز ظهورك على الإنترنت، ونساعدك على النمو بحلول عملية وموثوقة.',
  path: '/ar',
  alternatePath: '/',
  locale: 'ar',
})

// No Organization/WebSite JSON-LD here: the root layout renders the canonical
// @graph on every route, including Arabic ones, with name kept in Latin script
// ("TechParadice") so both locales resolve to the same entity.
export default function ArHomePage() {
  return <HomePage locale="ar" />
}
