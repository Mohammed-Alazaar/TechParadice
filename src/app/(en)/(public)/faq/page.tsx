import type { Metadata } from 'next'
import { PageHero } from '@/components/sections/PageHero'
import { FaqDirectory } from '@/components/sections/FaqDirectory'
import { CtaBanner } from '@/components/sections/CtaBanner'
import { faqEn } from '@/lib/faq-data'
import { buildMetadata } from '@/lib/seo'
import { SITE_URL, ldJson } from '@/lib/utils'

export const metadata: Metadata = buildMetadata({
  title: 'Frequently asked questions',
  description: 'Answers about TechParadice services, project process, pricing, timelines, and support.',
  path: '/faq',
  alternatePath: '/ar/faq',
})

export default function FaqPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${SITE_URL}/faq#faq`,
    inLanguage: 'en',
    mainEntity: faqEn.flatMap((category) => category.items).map(({ q, a }) => ({
      '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  }

  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(jsonLd) }} />
    <PageHero eyebrow="FAQ" title="Answers to your questions." description="Explore practical answers about working with TechParadice, from the first conversation to launch and ongoing support." />
    <FaqDirectory categories={faqEn} labels={{ eyebrow: 'Help & information', title: 'How can we help?', description: 'Choose a topic to find clear answers about our services and how we work.', allQuestions: 'FAQ categories' }} />
    <CtaBanner />
  </>
}
