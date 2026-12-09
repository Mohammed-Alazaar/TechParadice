import type { Metadata } from 'next'
import { PageHero } from '@/components/sections/PageHero'
import { CtaBanner } from '@/components/sections/CtaBanner'
import { WorkGrid } from '@/components/work/WorkGrid'
import { getPortfolio } from '@/lib/portfolio'
import { toEnCard } from '@/lib/work-view'
import { buildMetadata } from '@/lib/seo'
import { BasicPageSchema } from '@/components/seo/PageSchema'
import { SITE_URL, ldJson } from '@/lib/utils'

export const revalidate = 300

const description =
  'Explore TechParadice client work: websites, SEO, and digital projects, each with a live homepage preview, the services delivered, and how we approached it.'

export const metadata: Metadata = buildMetadata({
  title: 'Our Work',
  description,
  path: '/work',
  keywords: ['TechParadice portfolio', 'website development projects', 'SEO case studies', 'WordPress websites'],
})

export default async function WorkPage() {
  const portfolio = await getPortfolio()
  const items = portfolio.map(toEnCard)

  const itemList = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      url: `${SITE_URL}${item.href}`,
      name: `${item.client} | ${item.title}`,
    })),
  }

  return (
    <>
      <BasicPageSchema
        locale="en"
        path="/work"
        type="CollectionPage"
        name="Our Work"
        description={description}
        crumb="Our Work"
      />
      {items.length > 0 ? (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(itemList) }} />
      ) : null}
      <PageHero
        eyebrow="Our work"
        title={
          <>
            Websites and growth work{' '}
            <span className="text-teal">for real businesses.</span>
          </>
        }
        description="Browse the websites we have built and optimized. Open any project to see its homepage, the services we delivered, and how we approached the work."
      />

      <section className="work-listing">
        <div className="container-content">
          {items.length > 0 ? (
            <WorkGrid
              items={items}
              locale="en"
              labels={{
                all: 'All projects',
                view: 'View project',
                filter: 'Filter projects by service',
                tags: 'Tags',
                count: { one: '{n} project', other: '{n} projects' },
              }}
            />
          ) : (
            <div className="work-empty">
              <h2>Case studies are being prepared</h2>
              <p>
                We are documenting selected engagements in more detail. Contact us to discuss relevant
                experience for your project in the meantime.
              </p>
            </div>
          )}
        </div>
      </section>

      <CtaBanner
        heading="Have a similar challenge?"
        body="Share your goals and current setup. We will help you define a practical scope for the next step."
        ctaHref="/contact"
        ctaLabel="Discuss your project"
      />
    </>
  )
}
