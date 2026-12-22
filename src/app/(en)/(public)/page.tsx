import type { Metadata } from 'next'
import { buildMetadata } from '@/lib/seo'
import { HomePage } from '@/components/home/HomePage'

export const revalidate = 300

export const metadata: Metadata = buildMetadata({
  title: 'TechParadice | Digital Solutions for Business Growth',
  description:
    'We develop websites and digital products, improve your online visibility, and help you grow with practical, reliable solutions.',
  path: '/',
})

export default function EnHomePage() {
  return <HomePage locale="en" />
}
