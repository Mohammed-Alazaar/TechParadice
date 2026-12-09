import type { Metadata } from 'next'
import { PageHero } from '@/components/sections/PageHero'
import { ProductGrid } from '@/components/products/ProductGrid'
import { getProducts } from '@/lib/products'
import { buildMetadata } from '@/lib/seo'
import { BasicPageSchema } from '@/components/seo/PageSchema'

const description =
  'Software products built by TechParadice. Explore the tools we design, build, and run ourselves.'

export const revalidate = 300

export const metadata: Metadata = buildMetadata({
  title: 'Our Products',
  description,
  path: '/products',
  keywords: ['TechParadice products', 'TechParadice software', 'online tools'],
})

export default async function ProductsPage() {
  const products = await getProducts('en')

  return (
    <>
      <BasicPageSchema
        locale="en"
        path="/products"
        type="CollectionPage"
        name="Our Products"
        description={description}
        crumb="Our Products"
      />
      <PageHero
        eyebrow="Our products"
        title={
          <>
            Software we build{' '}
            <span className="text-teal">and run ourselves.</span>
          </>
        }
        description="Beyond client work, we design and build our own products. Here you can find each one and try it out."
      />

      <section className="work-listing">
        <div className="container-content">
          {products.length > 0 ? (
            <ProductGrid products={products} locale="en" />
          ) : (
            <div className="work-empty">
              <h2>Our first product is coming soon</h2>
              <p>We are getting it ready to launch. Check back here shortly to see what we have built.</p>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
