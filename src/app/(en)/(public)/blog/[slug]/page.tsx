import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { Section } from '@/components/ui/Section'
import { Badge } from '@/components/ui/Badge'
import { CtaBanner } from '@/components/sections/CtaBanner'
import { getPost, getAllPostSlugs, getPosts } from '@/lib/blog'
import { buildMetadata } from '@/lib/seo'
import { ORG_REF } from '@/lib/schema'
import { SITE_URL, ldJson } from '@/lib/utils'
import { MarkdownArticle } from '@/components/blog/MarkdownArticle'
import { getCuratedArticle, getCuratedTranslation } from '@/lib/b2b-articles'

export const dynamicParams = true

type Params = { params: { slug: string } }

export async function generateStaticParams() {
  const slugs = await getAllPostSlugs()
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const post = await getPost(params.slug)
  if (!post) return {}
  const curated = getCuratedArticle('en', post.slug)
  const translated = curated ? getCuratedTranslation(curated) : null
  return buildMetadata({
    title: post.metaTitle || post.title,
    description: post.metaDescription || post.excerpt,
    keywords: [...new Set([...(post.focusKeyword ? [post.focusKeyword] : []), ...(post.secondaryKeywords ?? []), ...(post.metaKeywords ?? [])])],
    path: curated?.canonicalPath ?? `/blog/${post.slug}`,
    alternatePath: translated?.canonicalPath ?? `/ar/blog/${post.slug}`,
    hasAlternate: translated ? true : Boolean(post.publishedAr || post.draft || getCuratedArticle('ar', post.slug)),
    openGraphType: 'article',
  })
}

export default async function BlogPostPage({ params }: Params) {
  const [post, all] = await Promise.all([getPost(params.slug), getPosts()])
  if (!post) notFound()

  const related = all.filter((p) => p.slug !== post.slug && p.category === post.category).slice(0, 2)
  const curated = getCuratedArticle('en', post.slug)

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: post.title,
      description: post.excerpt,
      inLanguage: 'en',
      ...(post.author ? { author: ORG_REF } : {}),
      ...(post.date ? { datePublished: post.date, dateModified: post.updatedAt ?? post.date } : {}),
      publisher: ORG_REF,
      mainEntityOfPage: { '@type': 'WebPage', '@id': `${SITE_URL}/blog/${post.slug}` },
      ...(post.cover ? { image: post.cover } : {}),
      articleSection: post.category,
      ...(curated ? { keywords: [curated.primaryKeyword, ...curated.secondaryKeywords] } : {}),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog` },
        { '@type': 'ListItem', position: 3, name: post.title, item: `${SITE_URL}/blog/${post.slug}` },
      ],
    },
  ]

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: ldJson(jsonLd) }}
      />
      <article className="bg-white pt-32 dark:bg-void sm:pt-40 lg:pt-48">
        <div className="container-content max-w-reading">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-[13px] font-semibold text-teal hover:underline"
          >
            <ArrowLeft size={14} />
            Back to all articles
          </Link>
          <Badge tone="teal" className="mt-6">
            {post.category}
          </Badge>
          <h1 className="mt-4 heading-h1 text-balance text-void dark:text-white">{post.title}</h1>
          <p className="mt-6 text-[14px] text-muted">
            {[post.author, post.date, post.readingTime].filter(Boolean).join(' · ')}
          </p>

          <div className="relative mt-12 aspect-[16/8] overflow-hidden rounded-2xl bg-gradient-to-br from-teal/20 via-neutral-100 to-white dark:via-void dark:to-surface">
            {post.cover ? (
              <Image src={post.cover} alt={post.title} fill className="object-cover" sizes="(min-width: 1024px) 75vw, 100vw" priority />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center font-display text-[180px] font-extrabold text-void/10 dark:text-white/10">
                /
              </div>
            )}
          </div>

          {post.contentMarkdown ? (
            <MarkdownArticle markdown={post.contentMarkdown} title={post.title} locale="en" />
          ) : (
            <div className="blog-content mt-12" dangerouslySetInnerHTML={{
              __html: post.body.length === 1 && /<[a-z][\s\S]*>/i.test(post.body[0])
                ? post.body[0]
                : post.body.map((p) => `<p>${p}</p>`).join(''),
            }} />
          )}

          {curated ? (
            <section className="article-service-links mt-12 border-t border-border-light pt-8 dark:border-border-dark" aria-labelledby="article-services-heading">
              <h2 id="article-services-heading">{`Explore related services`}</h2>
              <ul className="mt-4 flex flex-wrap gap-3">
                {curated.services.map((service) => {
                  const labels: Record<string, string> = {
                    services: 'Digital Marketing',
                    seo: 'B2B SEO',
                    'web-development': 'Website Development',
                    'content-creation': 'Content Marketing',
                    'paid-advertising': 'Google Ads & Paid Advertising',
                    'mobile-app-development': 'Mobile App Development',
                    'ui-ux-design': 'UI/UX Design',
                    'business-analytics-ai': 'Business Analytics AI',
                  }
                  return <li key={service}><Link href={service === 'services' ? '/services' : `/services/${service}`}>{labels[service] ?? service}</Link></li>
                })}
              </ul>
            </section>
          ) : null}

          {related.length > 0 ? (
            <div className="mt-16 border-t border-border-light pt-8 dark:border-border-dark">
              <p className="text-caption uppercase text-teal">Related articles</p>
              <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {related.map((r) => (
                  <li key={r.slug}>
                    <Link
                      href={`/blog/${r.slug}`}
                      className="block rounded-xl border border-border-light bg-neutral-50 p-5 transition-all hover:-translate-y-1 hover:border-teal/40 dark:border-border-dark dark:bg-surface"
                    >
                      <Badge>{r.category}</Badge>
                      <p className="mt-3 font-display text-[17px] font-semibold text-void dark:text-white">
                        {r.title}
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
        heading="Want to apply these ideas to your business?"
        body="Tell us what you are trying to improve, and we will help you identify a practical next step."
        ctaHref={curated ? '/free-audit' : '/contact'}
        ctaLabel={curated ? 'Request a free digital audit' : 'Start a conversation'}
      />
    </>
  )
}
