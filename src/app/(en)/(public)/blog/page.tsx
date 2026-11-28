import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { PageHero } from '@/components/sections/PageHero'
import { Section } from '@/components/ui/Section'
import { Badge } from '@/components/ui/Badge'
import { CtaBanner } from '@/components/sections/CtaBanner'
import { getPosts } from '@/lib/blog'
import { buildMetadata } from '@/lib/seo'
import { BasicPageSchema } from '@/components/seo/PageSchema'
import { BlogCategoryFilter, BlogPagination } from '@/components/blog/BlogListingControls'

export const revalidate = 300

export const metadata: Metadata = buildMetadata({
  title: 'Blog',
  description:
    'Practical articles from TechParadice on digital strategy, design, engineering, SEO, and growth.',
  path: '/blog',
})

const pageSize = 9

export default async function BlogPage({ searchParams }: { searchParams?: { category?: string; page?: string } }) {
  const posts = await getPosts()
  const knownCategories = Array.from(new Set(posts.map((post) => post.category)))
  const activeCategory = knownCategories.includes(searchParams?.category ?? '') ? searchParams?.category ?? '' : ''
  const filteredPosts = activeCategory ? posts.filter((post) => post.category === activeCategory) : posts
  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / pageSize))
  const requestedPage = Number(searchParams?.page ?? '1')
  const currentPage = Number.isFinite(requestedPage) ? Math.min(Math.max(1, Math.floor(requestedPage)), totalPages) : 1
  const pagePosts = filteredPosts.slice((currentPage - 1) * pageSize, currentPage * pageSize)
  const featured = currentPage === 1 ? pagePosts[0] : undefined
  const rest = featured ? pagePosts.slice(1) : pagePosts
  const categories = knownCategories.map((value) => ({ value, label: value }))

  return (
    <>
      <BasicPageSchema
        locale="en"
        path="/blog"
        type="CollectionPage"
        name="Blog"
        description="Practical articles from TechParadice on digital strategy, design, engineering, SEO, and growth."
        crumb="Blog"
      />
      <PageHero
        eyebrow="Insights"
        title={
          <>
            Useful thinking for{' '}
            <span className="text-teal">better digital decisions.</span>
          </>
        }
        description="Clear, practical perspectives on strategy, design, engineering, SEO, and sustainable growth."
      >
        <BlogCategoryFilter locale="en" categories={categories} activeCategory={activeCategory} />
      </PageHero>

      {featured ? (
      <Section tone="void" className="pt-0">
          <Link
            href={`/blog/${featured.slug}`}
            className="group grid gap-8 rounded-2xl border border-border-dark bg-surface p-8 transition-all hover:-translate-y-1 hover:border-teal/40 lg:grid-cols-[1.1fr_1fr] lg:p-10"
          >
            <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-gradient-to-br from-teal/20 via-void to-surface">
              {featured.cover ? (
                <Image src={featured.cover} alt={featured.title} fill className="object-cover" sizes="(min-width: 1024px) 55vw, 100vw" />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center font-display text-[96px] font-extrabold tracking-tight text-white/10">
                  /
                </div>
              )}
            </div>
            <div className="flex flex-col justify-center">
              <Badge tone="teal">Featured · {featured.category}</Badge>
              <h2 className="mt-4 heading-h2 text-balance text-white">{featured.title}</h2>
              <p className="mt-4 text-body-lg text-white/70">{featured.excerpt}</p>
              <p className="mt-6 text-[13px] text-muted">
                {[featured.author, featured.date, featured.readingTime].filter(Boolean).join(' · ')}
              </p>
            </div>
          </Link>
      </Section>
      ) : null}

      {rest.length > 0 ? (
        <Section tone="void" className="pt-0">
          <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/blog/${p.slug}`}
                  className="group flex h-full flex-col rounded-xl border border-border-dark bg-surface p-6 transition-all hover:-translate-y-1 hover:border-teal/40"
                >
                  <Badge>{p.category}</Badge>
                  <h3 className="mt-4 font-display text-h4 font-semibold text-white group-hover:text-teal">
                    {p.title}
                  </h3>
                  <p className="mt-2 flex-1 text-[14px] text-white/60">{p.excerpt}</p>
                  <p className="mt-6 text-[12px] text-muted">
                    {[p.date, p.readingTime].filter(Boolean).join(' · ')}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      ) : !featured ? (
        <Section tone="void" className="pt-0"><p>No articles match this category yet.</p></Section>
      ) : null}

      <div className="container-content pb-12">
        <BlogPagination locale="en" currentPage={currentPage} totalPages={totalPages} category={activeCategory} />
      </div>

      <CtaBanner
        heading="Have a digital challenge to solve?"
        body="Tell us what you are trying to improve, and we will help you identify a practical next step."
        ctaLabel="Start a conversation"
        ctaHref="/contact"
        secondaryLabel="Explore services"
        secondaryHref="/services"
      />
    </>
  )
}
