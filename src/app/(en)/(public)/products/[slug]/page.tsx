import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ProductDetail } from '@/components/products/ProductDetail'
import { getProduct, products } from '@/content/products/products'
import { workCoverUrl } from '@/lib/site-preview'
import { buildMetadata } from '@/lib/seo'
import { ORG_REF } from '@/lib/schema'
import { SITE_URL, ldJson } from '@/lib/utils'

export const dynamicParams = false

type Params = { params: { slug: string } }

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }))
}

export function generateMetadata({ params }: Params): Metadata {
  const product = getProduct(params.slug)
  if (!product) return {}
  const seo = product.seo
  return buildMetadata({
    title: seo.title,
    description: seo.description,
    path: `/products/${product.slug}`,
    alternatePath: `/ar/products/${product.slug}`,
    keywords: seo.keywords,
    image: workCoverUrl(product, 'og'),
  })
}

export default function ProductPage({ params }: Params) {
  const product = getProduct(params.slug)
  if (!product) notFound()

  const url = `${SITE_URL}/products/${product.slug}`
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: product.name,
      description: product.summary,
      inLanguage: 'en',
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'Web browser',
      ...(product.website ? { url: product.website } : {}),
      publisher: ORG_REF,
      mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}` },
        { '@type': 'ListItem', position: 2, name: 'Our Products', item: `${SITE_URL}/products` },
        { '@type': 'ListItem', position: 3, name: product.name, item: url },
      ],
    },
  ]

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(jsonLd) }} />
      <ProductDetail product={product} locale="en" />
    </>
  )
}
