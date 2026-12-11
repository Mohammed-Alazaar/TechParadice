import { notFound } from 'next/navigation'
import { getStartupCountry } from '@/content/startups/countries'
import {
  StartupCountryPage,
  startupCountryMetadata,
  startupCountryParams,
} from '@/components/startups/StartupPages'

type Params = { params: { country: string } }

export const dynamicParams = false

export function generateStaticParams() {
  return startupCountryParams()
}

export function generateMetadata({ params }: Params) {
  return startupCountryMetadata('ar', params.country)
}

export default function Page({ params }: Params) {
  if (!getStartupCountry(params.country)) notFound()
  return <StartupCountryPage locale="ar" slug={params.country} />
}
