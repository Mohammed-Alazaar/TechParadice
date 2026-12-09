import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { CtaBanner } from '@/components/sections/CtaBanner'
import { WorkDetail } from '@/components/work/WorkDetail'
import { getCaseStudy, getAllCaseStudySlugs, getPortfolio } from '@/lib/portfolio'
import { toEnDetail } from '@/lib/work-view'
import { workCoverUrl } from '@/lib/site-preview'
import { buildMetadata, composeDescription } from '@/lib/seo'
import { ORG_REF } from '@/lib/schema'
import { SITE_URL, ldJson } from '@/lib/utils'

export const dynamicParams = true

type Params = { params: { slug: string } }

export async function generateStaticParams() {
  const slugs = await getAllCaseStudySlugs()
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const study = await getCaseStudy(params.slug)
  if (!study) return {}
  return buildMetadata({
    title: study.seoTitle ?? `${study.client} | ${study.title}`,
    description: composeDescription(study.seoDescription ?? study.summary ?? study.challenge),
    path: `/work/${study.slug}`,
    alternatePath: `/ar/work/${study.slug}`,
    hasAlternate: Boolean(study.publishedAr),
    keywords: study.keywords,
    image: workCoverUrl(study, 'og'),
    openGraphType: 'article',
  })
}

export default async function CaseStudyPage({ params }: Params) {
  const [study, portfolio] = await Promise.all([getCaseStudy(params.slug), getPortfolio()])
  if (!study) notFound()

  const data = toEnDetail(study, portfolio)
  const url = `${SITE_URL}/work/${study.slug}`
  const image = workCoverUrl(study, 'og')

  // The canonical Organization is emitted once by the root layout, so author
  // and publisher reference it by @id rather than restating a second,
  // competing business entity on every case study.
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: `${study.client} | ${study.title}`,
      description: data.summary,
      inLanguage: 'en',
      author: ORG_REF,
      publisher: ORG_REF,
      mainEntityOfPage: { '@type': 'WebPage', '@id': url },
      about: study.services,
      ...(study.date ? { datePublished: study.date } : {}),
      ...(study.keywords?.length || study.tags?.length
        ? { keywords: [...(study.keywords ?? []), ...(study.tags ?? [])].join(', ') }
        : {}),
      ...(study.website
        ? { mentions: { '@type': 'WebSite', name: study.client, url: study.website } }
        : {}),
      ...(image ? { image } : {}),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Work', item: `${SITE_URL}/work` },
        { '@type': 'ListItem', position: 3, name: study.client, item: url },
      ],
    },
  ]

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(jsonLd) }} />
      <WorkDetail
        locale="en"
        data={data}
        labels={{
          work: 'Our work',
          workHref: '/work',
          visit: 'Visit website',
          discuss: 'Start a similar project',
          discussHref: '/contact',
          preview: 'Website preview',
          previewNote: 'Live homepage preview. Visit the website to see the full experience.',
          overview: 'Overview',
          approach: 'Our approach',
          delivered: 'What we delivered',
          details: 'Project details',
          client: 'Client',
          industry: 'Industry',
          services: 'Services',
          completed: 'Completed',
          website: 'Website',
          tags: 'Tags',
          outcomes: 'Outcome',
          prev: 'Previous project',
          next: 'Next project',
          homepageAlt: (c) => `${c} website homepage on desktop`,
          mobileAlt: (c) => `${c} website homepage on mobile`,
        }}
      />
      <CtaBanner
        heading="Working through a similar challenge?"
        body="Tell us about your goals, current setup, and constraints. We will help you define a practical next step."
        ctaHref="/contact"
        ctaLabel="Discuss your project"
      />
    </>
  )
}
