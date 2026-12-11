import { StartupsHub, startupsHubMetadata } from '@/components/startups/StartupPages'

export const metadata = startupsHubMetadata('ar')

export default function Page() {
  return <StartupsHub locale="ar" />
}
