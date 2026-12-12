import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound, redirect } from 'next/navigation'
import { ArrowRight } from 'lucide-react'
import { Section } from '@/components/ui/Section'
import { Badge } from '@/components/ui/Badge'
import { CtaBanner } from '@/components/sections/CtaBanner'
import { getArPost, getArPosts, getAllArPostSlugs, getPost } from '@/lib/blog'
import { buildMetadata } from '@/lib/seo'
import { ORG_REF } from '@/lib/schema'
import { SITE_URL, ldJson } from '@/lib/utils'
import { MarkdownArticle } from '@/components/blog/MarkdownArticle'
import { getCuratedArticle, getCuratedTranslation } from '@/lib/b2b-articles'

export const dynamicParams = true

type Params = { params: { slug: string } }

export async function generateStaticParams() {
  const slugs = await getAllArPostSlugs()
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const post = await getArPost(params.slug)
  if (!post) return {}
  const curated = getCuratedArticle('ar', post.slug)
  const translated = curated ? getCuratedTranslation(curated) : null
  return buildMetadata({
    title: post.metaTitleAr || post.titleAr,
    description: post.metaDescriptionAr || post.excerptAr,
    keywords: [...new Set([...(post.focusKeywordAr ? [post.focusKeywordAr] : []), ...(post.secondaryKeywordsAr ?? []), ...(post.metaKeywordsAr ?? [])])],
    path: curated?.canonicalPath ?? `/ar/blog/${post.slug}`,
    alternatePath: translated?.canonicalPath ?? `/blog/${post.slug}`,
    locale: 'ar',
    hasAlternate: translated ? true : Boolean(post.published || post.draft),
    openGraphType: 'article',
  })
}

const categoryLabels: Record<string, string> = {
  Web: 'تطوير الويب',
  Design: 'تصميم',
  Growth: 'نمو',
  Engineering: 'هندسة',
}

function formatArabicDate(date: string) {
  const parsed = new Date(/^\d{4}-\d{2}-\d{2}$/.test(date) ? `${date}T00:00:00Z` : date)
  if (Number.isNaN(parsed.getTime())) return date
  return new Intl.DateTimeFormat('ar', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(parsed)
}

function localizeReadingTime(readingTime: string) {
  const minutes = readingTime.match(/^(\d+)\s*(?:min|minutes?)(?:\s+read)?$/i)
  if (!minutes) return readingTime
  const count = Number(minutes[1])
  if (count === 1) return 'دقيقة قراءة'
  if (count === 2) return 'دقيقتان للقراءة'
  if (count >= 3 && count <= 10) return `${count} دقائق قراءة`
  return `${count} دقيقة قراءة`
}

export default async function ArBlogPostPage({ params }: Params) {
  const [post, all] = await Promise.all([getArPost(params.slug), getArPosts()])
  if (!post) {
    const englishPost = await getPost(params.slug)
    if (englishPost?.published) redirect('/ar/blog')
    notFound()
  }

  const related = all.filter((p) => p.slug !== post.slug && p.category === post.category).slice(0, 2)
  const curated = getCuratedArticle('ar', post.slug)
  // Arabic pages prefer an Arabic-specific cover, falling back to the shared one.
  const cover = post.coverAr || post.cover

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: post.titleAr,
      description: post.excerptAr,
      inLanguage: 'ar',
      ...(post.author ? { author: ORG_REF } : {}),
      ...(post.date ? { datePublished: post.date, dateModified: post.updatedAt ?? post.date } : {}),
      publisher: ORG_REF,
      mainEntityOfPage: { '@type': 'WebPage', '@id': `${SITE_URL}/ar/blog/${post.slug}` },
      ...(cover ? { image: cover } : {}),
      articleSection: post.category,
      ...(curated ? { keywords: [curated.primaryKeyword, ...curated.secondaryKeywords] } : {}),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'الرئيسية', item: `${SITE_URL}/ar` },
        { '@type': 'ListItem', position: 2, name: 'المدونة', item: `${SITE_URL}/ar/blog` },
        { '@type': 'ListItem', position: 3, name: post.titleAr, item: `${SITE_URL}/ar/blog/${post.slug}` },
      ],
    },
  ]

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: ldJson(jsonLd) }}
      />
      <article className="bg-void pt-32 sm:pt-40 lg:pt-48">
        <div className="container-content max-w-reading">
          <Link
            href="/ar/blog"
            className="inline-flex items-center gap-2 text-[13px] font-semibold text-teal hover:underline"
          >
            <ArrowRight size={14} />
            العودة إلى جميع المقالات
          </Link>
          <Badge tone="teal" className="mt-6">
            {categoryLabels[post.category] ?? post.categoryAr ?? post.category}
          </Badge>
          <h1 className="mt-4 heading-h1 text-balance text-white">{post.titleAr}</h1>
          <p className="mt-6 text-[14px] text-muted">
            {[post.author, post.date ? formatArabicDate(post.date) : '', localizeReadingTime(post.readingTimeAr ?? post.readingTime)].filter(Boolean).join(' · ')}
          </p>

          <div className="relative mt-12 aspect-[16/8] overflow-hidden rounded-2xl bg-gradient-to-br from-teal/20 via-void to-surface">
            {cover ? (
              <Image src={cover} alt={post.titleAr} fill className="object-cover" sizes="(min-width: 1024px) 75vw, 100vw" priority />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center font-display text-[180px] font-extrabold text-white/10">
                /
              </div>
            )}
          </div>

          {post.contentMarkdown ? (
            <MarkdownArticle markdown={post.contentMarkdown} title={post.titleAr} locale="ar" />
          ) : (
            <div className="blog-content mt-12" dangerouslySetInnerHTML={{
              __html: post.bodyAr.length === 1 && /<[a-z][\s\S]*>/i.test(post.bodyAr[0])
                ? post.bodyAr[0]
                : post.bodyAr.map((p) => `<p>${p}</p>`).join(''),
            }} />
          )}

          {curated ? (
            <section className="article-service-links mt-12 border-t border-border-light pt-8 dark:border-border-dark" aria-labelledby="article-services-heading">
              <h2 id="article-services-heading">خدمات ذات صلة</h2>
              <ul className="mt-4 flex flex-wrap gap-3">
                {curated.services.map((service) => {
                  const labels: Record<string, string> = {
                    services: '\u0627\u0644\u062a\u0633\u0648\u064a\u0642 \u0627\u0644\u0631\u0642\u0645\u064a',
                    seo: 'تحسين محركات البحث B2B',
                    'web-development': 'تطوير المواقع',
                    'content-creation': 'إنشاء المحتوى',
                    'paid-advertising': 'إعلانات Google والإعلانات المدفوعة',
                    'mobile-app-development': 'تطوير تطبيقات الجوال',
                    'ui-ux-design': 'تصميم واجهات وتجربة المستخدم',
                    'business-analytics-ai': 'مساعد تحليل الأعمال الذكي',
                  }
                  return <li key={service}><Link href={service === 'services' ? '/ar/services' : `/ar/services/${service}`}>{labels[service] ?? service}</Link></li>
                })}
              </ul>
            </section>
          ) : null}

          {related.length > 0 ? (
            <div className="mt-16 border-t border-border-dark pt-8">
              <p className="text-caption uppercase text-teal">مقالات ذات صلة</p>
              <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {related.map((r) => (
                  <li key={r.slug}>
                    <Link
                      href={`/ar/blog/${r.slug}`}
                      className="block rounded-xl border border-border-dark bg-surface p-5 transition-all hover:-translate-y-1 hover:border-teal/40"
                    >
                      <Badge>{categoryLabels[r.category] ?? r.categoryAr ?? r.category}</Badge>
                      <p className="mt-3 font-display text-[17px] font-semibold text-white">
                        {r.titleAr}
                      </p>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </article>

      <Section tone="void" />
      <CtaBanner
        heading="هل تريد تطبيق هذه الأفكار في عملك؟"
        body="أخبرنا بما تريد تحسينه، وسنساعدك على تحديد خطوة تالية عملية."
        ctaLabel={curated ? '\u0627\u0637\u0644\u0628 \u062a\u062f\u0642\u064a\u0642\u0627\u064b \u0631\u0642\u0645\u064a\u0627\u064b \u0645\u062c\u0627\u0646\u064a\u0627\u064b' : '\u0627\u0628\u062f\u0623 \u0627\u0644\u0645\u062d\u0627\u062f\u062b\u0629'}
        ctaHref={curated ? '/ar/free-audit' : '/ar/contact'}
        secondaryHref="/ar/work"
        secondaryLabel="اطّلع على أعمالنا"
      />
    </>
  )
}
