import type { Metadata } from 'next'
import { PageHero } from '@/components/sections/PageHero'
import { FaqDirectory } from '@/components/sections/FaqDirectory'
import { CtaBanner } from '@/components/sections/CtaBanner'
import { faqAr } from '@/lib/faq-data'
import { buildMetadata } from '@/lib/seo'
import { SITE_URL, ldJson } from '@/lib/utils'

export const metadata: Metadata = buildMetadata({
  title: 'الأسئلة الشائعة',
  description: 'إجابات عن خدمات TechParadice وآلية العمل والأسعار والجداول الزمنية والدعم.',
  path: '/ar/faq',
  alternatePath: '/faq',
  locale: 'ar',
})

export default function ArFaqPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${SITE_URL}/ar/faq#faq`,
    inLanguage: 'ar',
    mainEntity: faqAr.flatMap((category) => category.items).map(({ q, a }) => ({
      '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  }

  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(jsonLd) }} />
    <PageHero eyebrow="الأسئلة الشائعة" title="إجابات واضحة عن أسئلتك." description="تعرّف على خدمات TechParadice وآلية العمل، من المحادثة الأولى وحتى الإطلاق والدعم المستمر." />
    <FaqDirectory isArabic categories={faqAr} labels={{ eyebrow: 'المساعدة والمعلومات', title: 'كيف يمكننا مساعدتك؟', description: 'اختر موضوعاً للاطلاع على إجابات واضحة حول خدماتنا وطريقة عملنا.', allQuestions: 'تصنيفات الأسئلة الشائعة' }} />
    <CtaBanner heading="هل لديك سؤال آخر؟" body="أخبرنا بما تريد تحقيقه، وسنقترح خطوة عملية تناسب أهدافك وأولوياتك." ctaHref="/ar/free-audit" ctaLabel="اطلب تدقيقاً مجانياً" secondaryHref="/ar/contact" secondaryLabel="تواصل معنا" />
  </>
}
