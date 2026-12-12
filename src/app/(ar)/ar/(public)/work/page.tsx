import type { Metadata } from 'next'
import { PageHero } from '@/components/sections/PageHero'
import { CtaBanner } from '@/components/sections/CtaBanner'
import { WorkGrid } from '@/components/work/WorkGrid'
import { getArPortfolio } from '@/lib/portfolio'
import { toArCard } from '@/lib/work-view'
import { buildMetadata } from '@/lib/seo'
import { BasicPageSchema } from '@/components/seo/PageSchema'
import { SITE_URL, ldJson } from '@/lib/utils'

export const revalidate = 300

const description =
  'استكشف أعمال TechParadice في تطوير المواقع وتحسين محركات البحث والمشاريع الرقمية، مع معاينة حية للصفحة الرئيسية لكل مشروع والخدمات المقدمة ومنهجية العمل.'

export const metadata: Metadata = buildMetadata({
  title: 'أعمالنا | TechParadice',
  description,
  path: '/ar/work',
  alternatePath: '/work',
  locale: 'ar',
  keywords: ['أعمال TechParadice', 'مشاريع تطوير المواقع', 'دراسات حالة SEO', 'مواقع ووردبريس'],
})

export default async function ArWorkPage() {
  const portfolio = await getArPortfolio()
  const items = portfolio.map(toArCard)

  const itemList = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      url: `${SITE_URL}${item.href}`,
      name: `${item.client} — ${item.title}`,
    })),
  }

  return (
    <>
      <BasicPageSchema
        locale="ar"
        path="/work"
        type="CollectionPage"
        name="أعمالنا | TechParadice"
        description={description}
        crumb="أعمالنا"
      />
      {items.length > 0 ? (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(itemList) }} />
      ) : null}
      <PageHero
        eyebrow="أعمالنا"
        title={
          <>
            مواقع وأعمال نمو رقمي{' '}
            <span className="text-teal">لشركات حقيقية.</span>
          </>
        }
        description="تصفّح المواقع التي بنيناها وحسّناها. افتح أي مشروع لترى صفحته الرئيسية والخدمات التي قدمناها وطريقة عملنا."
      />

      <section className="work-listing">
        <div className="container-content">
          {items.length > 0 ? (
            <WorkGrid
              items={items}
              locale="ar"
              labels={{
                all: 'كل المشاريع',
                view: 'عرض المشروع',
                filter: 'تصفية المشاريع حسب الخدمة',
                tags: 'الوسوم',
                count: { one: 'مشروع واحد', other: 'عدد المشاريع: {n}' },
              }}
            />
          ) : (
            <div className="work-empty">
              <h2>نعمل على إعداد دراسات الحالة</h2>
              <p>نوثّق مشاريع مختارة بتفاصيل أكثر. تواصل معنا في الأثناء لمناقشة خبراتنا المرتبطة بمشروعك.</p>
            </div>
          )}
        </div>
      </section>

      <CtaBanner
        heading="هل تريد مناقشة مشروعك؟"
        body="شاركنا أهدافك والتحدي الذي تواجهه، وسنساعدك على تحديد نطاق عملي وخطوة تالية واضحة."
        ctaLabel="ابدأ المحادثة"
        ctaHref="/ar/contact"
        secondaryHref="/ar/services"
        secondaryLabel="استكشف خدماتنا"
      />
    </>
  )
}
