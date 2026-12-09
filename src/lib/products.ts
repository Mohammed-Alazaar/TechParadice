import { unstable_cache } from 'next/cache'
import dbConnect from './mongodb'
import ProductModel from './models/Product'
import { products as staticProducts, type Product } from '@/content/products/products'
import { ensureContentMigrated, staticProductToDoc } from './content-migration'

/**
 * Products are managed in the admin dashboard (Products) and stored in the
 * Product collection. src/content/products/products.ts was imported once (see
 * content-migration.ts) and is now only a fallback for when the database
 * can't be reached.
 */

export type PublicProduct = Product & { publishedEn: boolean; publishedAr: boolean }

function toProduct(doc: any): PublicProduct {
  const list = (v: unknown) => (Array.isArray(v) ? (v as string[]) : [])
  return {
    slug: doc.slug,
    name: doc.name,
    website: doc.website || undefined,
    cover: doc.cover || undefined,
    tech: list(doc.tech),
    category: doc.category,
    tagline: doc.tagline,
    summary: doc.summary,
    features: list(doc.features),
    tags: list(doc.tags),
    launch: doc.launch || undefined,
    seo: {
      title: doc.seoTitle || doc.name,
      description: doc.seoDescription || doc.summary,
      keywords: list(doc.keywords),
    },
    ar: {
      category: doc.categoryAr || doc.category,
      tagline: doc.taglineAr || doc.tagline,
      summary: doc.summaryAr || doc.summary,
      features: list(doc.featuresAr),
      tags: list(doc.tagsAr),
      launch: doc.launchAr || undefined,
      seo: {
        title: doc.seoTitleAr || doc.name,
        description: doc.seoDescriptionAr || doc.summaryAr || doc.summary,
        keywords: list(doc.keywordsAr),
      },
    },
    publishedEn: doc.published !== false,
    publishedAr: Boolean(doc.publishedAr && doc.taglineAr && doc.summaryAr),
  }
}

const getAllProducts = unstable_cache(
  async (): Promise<PublicProduct[]> => {
    try {
      await dbConnect()
      await ensureContentMigrated()
      const docs = await ProductModel.find({}).sort({ order: 1, createdAt: 1 }).lean()
      return docs.map(toProduct)
    } catch (err) {
      console.error('[products] database unavailable, using built-in products', err)
      return staticProducts.map((p, i) => toProduct(staticProductToDoc(p, i)))
    }
  },
  ['products-v1'],
  { revalidate: 300, tags: ['products'] },
)

export async function getProducts(locale: 'en' | 'ar'): Promise<PublicProduct[]> {
  const all = await getAllProducts()
  return all.filter((p) => (locale === 'ar' ? p.publishedAr : p.publishedEn))
}

export async function getProduct(slug: string, locale: 'en' | 'ar'): Promise<PublicProduct | null> {
  return (await getProducts(locale)).find((p) => p.slug === slug) ?? null
}
