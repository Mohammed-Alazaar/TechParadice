import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { CtaBanner } from '@/components/sections/CtaBanner'
import { WorkDetail } from '@/components/work/WorkDetail'
import { getArCaseStudy, getAllArCaseStudySlugs, getArPortfolio } from '@/lib/portfolio'
import { toArDetail } from '@/lib/work-view'
import { workCoverUrl } from '@/lib/site-preview'
import { buildMetadata, composeDescription } from '@/lib/seo'
import { ORG_REF } from '@/lib/schema'
import { SITE_URL, ldJson } from '@/lib/utils'

export const dynamicParams = true

type Params = { params: { slug: string } }

export async function generateStaticParams() {
  const slugs = await getAllArCaseStudySlugs()
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const study = await getArCaseStudy(params.slug)
  if (!study) return {}
  return buildMetadata({
    title: study.seoTitleAr ?? `${study.client} — ${study.titleAr}`,
    description: composeDescription(study.seoDescriptionAr ?? study.summaryAr ?? study.challengeAr),
    path: `/ar/work/${study.slug}`,
    alternatePath: `/work/${study.slug}`,
    locale: 'ar',
    hasAlternate: Boolean(study.published),
    keywords: study.keywordsAr,
    image: workCoverUrl(study, 'og'),
    openGraphType: 'article',
  })
}

export default async function ArCaseStudyPage({ params }: Params) {
  const [study, portfolio] = await Promise.all([getArCaseStudy(params.slug), getArPortfolio()])
  if (!study) notFound()

  const data = toArDetail(study, portfolio)
  const url = `${SITE_URL}/ar/work/${study.slug}`
  const image = workCoverUrl(study, 'og')

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: `${study.client} — ${study.titleAr}`,
      description: data.summary,
      inLanguage: 'ar',
      author: ORG_REF,
      publisher: ORG_REF,
      mainEntityOfPage: { '@type': 'WebPage', '@id': url },
      about: study.services,
      ...(study.date ? { datePublished: study.date } : {}),
      ...(study.keywordsAr?.length || study.tagsAr?.length
        ? { keywords: [...(study.keywordsAr ?? []), ...(study.tagsAr ?? [])].join('، ') }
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
        { '@type': 'ListItem', position: 1, name: 'الرئيسية', item: `${SITE_URL}/ar` },
        { '@type': 'ListItem', position: 2, name: 'أعمالنا', item: `${SITE_URL}/ar/work` },
        { '@type': 'ListItem', position: 3, name: study.client, item: url },
      ],
    },
  ]

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(jsonLd) }} />
      <WorkDetail
        locale="ar"
        data={data}
        labels={{
          work: 'أعمالنا',
          workHref: '/ar/work',
          visit: 'زيارة الموقع',
          discuss: 'ابدأ مشروعاً مشابهاً',
          discussHref: '/ar/contact',
          preview: 'معاينة الموقع',
          previewNote: 'معاينة حية للصفحة الرئيسية. زر الموقع لتجربته كاملاً.',
          overview: 'نظرة عامة',
          approach: 'منهجية العمل',
          delivered: 'ما نفذناه',
          details: 'تفاصيل المشروع',
          client: 'العميل',
          industry: 'القطاع',
          services: 'الخدمات',
          completed: 'تاريخ الإنجاز',
          website: 'الموقع',
          tags: 'الوسوم',
          outcomes: 'النتيجة',
          prev: 'المشروع السابق',
          next: 'المشروع التالي',
          homepageAlt: (c) => `الصفحة الرئيسية لموقع ${c} على الحاسوب`,
          mobileAlt: (c) => `الصفحة الرئيسية لموقع ${c} على الجوال`,
        }}
      />
      <CtaBanner
        heading="هل لديك تحدٍ مشابه؟"
        body="أخبرنا بما تريد تحقيقه، وسنساعدك على تحديد المسار المناسب من الفكرة إلى النتيجة."
        ctaLabel="اطلب تدقيقك المجاني"
        ctaHref="/ar/free-audit"
        secondaryHref="/ar/services"
        secondaryLabel="استكشف خدماتنا"
      />
    </>
  )
}
