import type { Metadata } from 'next'
import { PageHero } from '@/components/sections/PageHero'
import { ProductGrid } from '@/components/products/ProductGrid'
import { getProducts } from '@/lib/products'
import { buildMetadata } from '@/lib/seo'
import { BasicPageSchema } from '@/components/seo/PageSchema'

const description = 'منتجات برمجية من تطوير TechParadice. استكشف الأدوات التي نصممها ونبنيها ونديرها بأنفسنا.'

export const revalidate = 300

export const metadata: Metadata = buildMetadata({
  title: 'منتجاتنا | TechParadice',
  description,
  path: '/ar/products',
  alternatePath: '/products',
  locale: 'ar',
  keywords: ['منتجات TechParadice', 'برمجيات TechParadice', 'أدوات أونلاين'],
})

export default async function ArProductsPage() {
  const products = await getProducts('ar')

  return (
    <>
      <BasicPageSchema
        locale="ar"
        path="/products"
        type="CollectionPage"
        name="منتجاتنا | TechParadice"
        description={description}
        crumb="منتجاتنا"
      />
      <PageHero
        eyebrow="منتجاتنا"
        title={
          <>
            برمجيات نبنيها{' '}
            <span className="text-teal">ونديرها بأنفسنا.</span>
          </>
        }
        description="إلى جانب أعمالنا للعملاء، نصمم ونبني منتجاتنا الخاصة. ستجد هنا كل منتج ويمكنك تجربته."
      />

      <section className="work-listing">
        <div className="container-content">
          {products.length > 0 ? (
            <ProductGrid products={products} locale="ar" />
          ) : (
            <div className="work-empty">
              <h2>منتجنا الأول قريبًا</h2>
              <p>نعمل على تجهيزه للإطلاق. عد إلى هذه الصفحة قريبًا لترى ما بنيناه.</p>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
