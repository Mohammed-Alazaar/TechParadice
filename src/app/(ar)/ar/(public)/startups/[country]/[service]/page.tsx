import { notFound } from 'next/navigation'
import { getStartupCountry } from '@/content/startups/countries'
import { getStartupService } from '@/content/startups/services'
import {
  StartupServicePage,
  startupServiceMetadata,
  startupServiceParams,
} from '@/components/startups/StartupPages'

type Params = { params: { country: string; service: string } }

export const dynamicParams = false

export function generateStaticParams() {
  return startupServiceParams()
}

export function generateMetadata({ params }: Params) {
  return startupServiceMetadata('ar', params.country, params.service)
}

export default function Page({ params }: Params) {
  if (!getStartupCountry(params.country) || !getStartupService(params.service)) notFound()
  return <StartupServicePage locale="ar" country={params.country} service={params.service} />
}
