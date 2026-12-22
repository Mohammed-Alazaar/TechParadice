import 'dotenv/config'
import mongoose from 'mongoose'
import records from '../src/content/b2b-seo-articles.json'
import BlogPostModel from '../src/lib/models/BlogPost'
import ServiceModel from '../src/lib/models/Service'

type ArticleRecord = (typeof records)[number]

function readingTime(markdown: string) {
  const words = markdown.trim().split(/\s+/).filter(Boolean).length
  return `${Math.max(1, Math.ceil(words / 200))} min read`
}

const categoryLabelsAr: Record<string, string> = {
  'B2B Marketing': 'التسويق بين الشركات',
  'B2B Paid Advertising': 'الإعلانات المدفوعة بين الشركات',
  'B2B Content Marketing': 'تسويق المحتوى بين الشركات',
  'B2B Website Marketing': 'تسويق مواقع الشركات',
  'Software Development': 'تطوير البرمجيات',
}

async function main() {
  if (!process.env.MONGODB_URI) throw new Error('MONGODB_URI not set in .env or environment')

  const groups = new Map<string, Partial<Record<'en' | 'ar', ArticleRecord>>>()
  for (const record of records as ArticleRecord[]) {
    const pair = groups.get(record.translationId) ?? {}
    if (pair[record.locale]) throw new Error(`Duplicate ${record.locale} record for ${record.translationId}`)
    pair[record.locale] = record
    groups.set(record.translationId, pair)
  }

  const operations = [...groups.entries()].flatMap(([translationId, pair]) => {
    const en = pair.en
    const ar = pair.ar
    // Arabic translation of an English post that was written in the admin dashboard.
    if (ar && !en) return []
    if (!en || !ar) throw new Error(`Missing translation for ${translationId}`)
    if (en.slug !== ar.slug) throw new Error(`Slug mismatch for ${translationId}`)
    return {
      updateOne: {
        filter: { slug: en.slug },
        update: {
          $set: {
            slug: en.slug,
            title: en.title,
            excerpt: en.metaDescription,
            category: en.category,
            categoryAr: categoryLabelsAr[en.category] ?? 'مقالات الأعمال والتقنية',
            author: 'TechParadice',
            date: '',
            readingTime: readingTime(en.markdown),
            readingTimeAr: `${readingTime(ar.markdown).match(/\d+/)?.[0] ?? '1'} دقيقة قراءة`,
            body: [en.markdown],
            bodyAr: [ar.markdown],
            contentMarkdown: en.markdown,
            contentMarkdownAr: ar.markdown,
            published: true,
            publishedAr: true,
            draft: false,
            focusKeyword: en.primaryKeyword,
            focusKeywordAr: ar.primaryKeyword,
            secondaryKeywords: en.secondaryKeywords,
            secondaryKeywordsAr: ar.secondaryKeywords,
            metaTitle: en.seoTitle,
            metaDescription: en.metaDescription,
            metaKeywords: en.secondaryKeywords,
            metaTitleAr: ar.seoTitle,
            metaDescriptionAr: ar.metaDescription,
            metaKeywordsAr: ar.secondaryKeywords,
            translationId,
            importSource: 'seo-markdown-collection',
          },
        },
        upsert: true,
      },
    }
  })

  await mongoose.connect(process.env.MONGODB_URI)
  try {
    const result = await BlogPostModel.bulkWrite(operations, { ordered: false })
    const storedCount = await BlogPostModel.countDocuments({ translationId: { $in: [...groups.keys()] } })
    const requestedServices = [...new Set((records as ArticleRecord[]).flatMap((article) => article.services))].filter((slug) => slug !== 'services')
    const storedServices = await ServiceModel.find({ slug: { $in: requestedServices } }, { slug: 1 }).lean()
    const existingServices = new Set(storedServices.map((service: any) => service.slug))
    const missingServices = requestedServices.filter((slug) => !existingServices.has(slug))
    console.log(`SEO article import complete: ${result.upsertedCount} created, ${result.modifiedCount} changed, ${storedCount} bilingual records verified.`)
    console.log(`Related service slugs present: ${requestedServices.length - missingServices.length}/${requestedServices.length}${missingServices.length ? `; missing: ${missingServices.join(', ')}` : ''}.`)
  } finally {
    await mongoose.disconnect()
  }
}

main().catch((error) => {
  console.error(error)
  process.exitCode = 1
})
