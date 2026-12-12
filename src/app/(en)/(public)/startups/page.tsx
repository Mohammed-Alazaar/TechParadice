import { StartupsHub, startupsHubMetadata } from '@/components/startups/StartupPages'

export const metadata = startupsHubMetadata('en')

export default function Page() {
  return <StartupsHub locale="en" />
}
