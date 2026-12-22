import { unstable_cache } from 'next/cache'
import dbConnect from './mongodb'
import BlogPostModel from './models/BlogPost'
import { getCuratedArticle, getCuratedArticles } from './b2b-articles'

export type BlogPost = {
  _id: string
  slug: string
  title: string
  excerpt: string
  category: string
  categoryAr?: string
  author: string
  date: string
  readingTime: string
  readingTimeAr?: string
  body: string[]
  cover?: string
  coverAr?: string
  published: boolean
  /** same document also carries the Arabic publish flag */
  publishedAr?: boolean
  draft?: boolean
  tags?: string[]
  tagsAr?: string[]
  focusKeyword?: string
  focusKeywordAr?: string
  secondaryKeywords?: string[]
  secondaryKeywordsAr?: string[]
  importSource?: string
  metaTitle?: string
  metaDescription?: string
  metaKeywords?: string[]
  /** Mongoose `{ timestamps: true }` writes this; spread through by the mapper. */
  updatedAt?: string
  translationId?: string
  contentMarkdown?: string
}

export type BlogPostAr = {
  _id: string
  slug: string
  titleAr: string
  excerptAr: string
  category: string
  categoryAr?: string
  author: string
  date: string
  readingTime: string
  readingTimeAr?: string
  bodyAr: string[]
  cover?: string
  /** optional Arabic-specific cover; Arabic pages use this when set, else `cover` */
  coverAr?: string
  publishedAr: boolean
  /** same document also carries the English publish flag */
  published?: boolean
  draft?: boolean
  tags?: string[]
  tagsAr?: string[]
  focusKeyword?: string
  focusKeywordAr?: string
  secondaryKeywords?: string[]
  secondaryKeywordsAr?: string[]
  importSource?: string
  metaTitleAr?: string
  metaDescriptionAr?: string
  metaKeywordsAr?: string[]
  /** Mongoose `{ timestamps: true }` writes this; spread through by the mapper. */
  updatedAt?: string
  translationId?: string
  contentMarkdown?: string
}

function toPost(doc: any): BlogPost {
  return { ...doc, _id: doc._id?.toString() }
}

function toArPost(doc: any): BlogPostAr {
  return { ...doc, contentMarkdown: doc.contentMarkdownAr ?? doc.contentMarkdown, _id: doc._id?.toString() }
}

const arabicCategories: Record<string, string> = {
  Web: 'تطوير الويب',
  'B2B Marketing': 'التسويق بين الشركات',
  'B2B Paid Advertising': 'الإعلانات المدفوعة بين الشركات',
  'B2B Content Marketing': 'تسويق المحتوى بين الشركات',
  'B2B Website Marketing': 'تسويق مواقع الشركات',
  'Software Development': 'تطوير البرمجيات',
  'B2B SEO': 'تحسين محركات البحث للشركات',
  'Startup Growth': 'نمو الشركات الناشئة',
}

function readingTime(markdown: string) {
  const words = markdown.replace(/[#>*_`|~-]/g, ' ').trim().split(/\s+/).filter(Boolean).length
  return `${Math.max(1, Math.ceil(words / 200))} min read`
}

function toCuratedPost(article: ReturnType<typeof getCuratedArticles>[number]): BlogPost {
  return {
    _id: article.translationId,
    slug: article.slug,
    title: article.title,
    excerpt: article.metaDescription,
    category: article.category,
    author: '',
    date: article.publishedAt ?? '',
    readingTime: readingTime(article.markdown),
    body: [],
    published: true,
    publishedAr: true,
    draft: false,
    focusKeyword: article.primaryKeyword,
    secondaryKeywords: article.secondaryKeywords,
    metaTitle: article.seoTitle,
    metaDescription: article.metaDescription,
    metaKeywords: article.secondaryKeywords,
    translationId: article.translationId,
    contentMarkdown: article.markdown,
  }
}

function toCuratedArPost(article: ReturnType<typeof getCuratedArticles>[number]): BlogPostAr {
  const minutes = readingTime(article.markdown).match(/\d+/)?.[0] ?? '1'
  return {
    _id: article.translationId,
    slug: article.slug,
    titleAr: article.title,
    excerptAr: article.metaDescription,
    category: article.category,
    categoryAr: arabicCategories[article.category] ?? 'التسويق بين الشركات',
    author: '',
    date: article.publishedAt ?? '',
    readingTime: `${minutes} min read`,
    readingTimeAr: `${minutes} دقائق قراءة`,
    bodyAr: [],
    cover: article.cover,
    publishedAr: true,
    published: true,
    draft: false,
    focusKeywordAr: article.primaryKeyword,
    secondaryKeywordsAr: article.secondaryKeywords,
    metaTitleAr: article.seoTitle,
    metaDescriptionAr: article.metaDescription,
    metaKeywordsAr: article.secondaryKeywords,
    translationId: article.translationId,
    contentMarkdown: article.markdown,
  }
}

function sortPosts<T extends { date: string; contentMarkdown?: string }>(posts: T[]) {
  return posts.sort((a, b) => Number(Boolean(b.contentMarkdown)) - Number(Boolean(a.contentMarkdown)) || b.date.localeCompare(a.date))
}

const completeArabicPostFilter = {
  titleAr: { $type: 'string', $ne: '' },
  excerptAr: { $type: 'string', $ne: '' },
  'bodyAr.0': { $exists: true },
}

/**
 * Changes whenever checked-in curated articles are added or removed, so cached
 * post lists from an earlier deployment are never reused after new articles ship.
 */
const CURATED_VERSION = `curated-${getCuratedArticles('en').length}-${getCuratedArticles('ar').length}`

/** Drafts are visible in local development and Vercel preview deployments. */
export const draftsVisible =
  process.env.NODE_ENV !== 'production' || process.env.VERCEL_ENV === 'preview'

function visiblePostFilter(language: 'en' | 'ar') {
  const publishedKey = language === 'en' ? 'published' : 'publishedAr'
  const publicFilter = { [publishedKey]: true, draft: { $ne: true } }
  if (!draftsVisible) return publicFilter

  return {
    $or: [
      publicFilter,
      { draft: true },
    ],
  }
}

export const getPosts = unstable_cache(
  async (): Promise<BlogPost[]> => {
    const curated = getCuratedArticles('en').map(toCuratedPost)
    try {
      await dbConnect()
      const docs = await BlogPostModel.find(visiblePostFilter('en')).sort({ date: -1 }).lean()
      const databasePosts = docs.map(toPost)
      const slugs = new Set(databasePosts.map((post) => post.slug))
      return sortPosts([...databasePosts, ...curated.filter((post) => !slugs.has(post.slug))])
    } catch {
      return curated
    }
  },
  ['posts', draftsVisible ? 'drafts-visible' : 'published-only', CURATED_VERSION],
  { revalidate: 300, tags: ['blog'] },
)

export const getPost = unstable_cache(
  async (slug: string): Promise<BlogPost | null> => {
    const curated = getCuratedArticle('en', slug)
    try {
      await dbConnect()
      const doc = await BlogPostModel.findOne({ slug, ...visiblePostFilter('en') }).lean()
      if (doc) return toPost(doc)
    } catch {
      // Keep the checked-in content available during database outages.
    }
    return curated ? toCuratedPost(curated) : null
  },
  ['post', draftsVisible ? 'drafts-visible' : 'published-only', CURATED_VERSION],
  { revalidate: 300, tags: ['blog'] },
)

export const getAllPostSlugs = unstable_cache(
  async (): Promise<string[]> => {
    const curated = getCuratedArticles('en').map((article) => article.slug)
    try {
      await dbConnect()
      const docs = await BlogPostModel.find(visiblePostFilter('en'), { slug: 1 }).lean()
      return [...new Set([...curated, ...docs.map((d) => d.slug)])]
    } catch {
      return curated
    }
  },
  ['post-slugs', draftsVisible ? 'drafts-visible' : 'published-only', CURATED_VERSION],
  { revalidate: 300, tags: ['blog'] },
)

export const getArPosts = unstable_cache(
  async (): Promise<BlogPostAr[]> => {
    const curated = getCuratedArticles('ar').map(toCuratedArPost)
    try {
      await dbConnect()
      const docs = await BlogPostModel.find({ ...visiblePostFilter('ar'), ...completeArabicPostFilter }).sort({ date: -1 }).lean()
      const databasePosts = docs.map(toArPost)
      const slugs = new Set(databasePosts.map((post) => post.slug))
      return sortPosts([...databasePosts, ...curated.filter((post) => !slugs.has(post.slug))])
    } catch {
      return curated
    }
  },
  ['posts-ar', draftsVisible ? 'drafts-visible' : 'published-only', CURATED_VERSION],
  { revalidate: 300, tags: ['blog'] },
)

export const getArPost = unstable_cache(
  async (slug: string): Promise<BlogPostAr | null> => {
    const curated = getCuratedArticle('ar', slug)
    try {
      await dbConnect()
      const doc = await BlogPostModel.findOne({ slug, ...visiblePostFilter('ar'), ...completeArabicPostFilter }).lean()
      if (doc) return toArPost(doc)
    } catch {
      // Keep the checked-in content available during database outages.
    }
    return curated ? toCuratedArPost(curated) : null
  },
  ['post-ar', draftsVisible ? 'drafts-visible' : 'published-only', CURATED_VERSION],
  { revalidate: 300, tags: ['blog'] },
)

export const getAllArPostSlugs = unstable_cache(
  async (): Promise<string[]> => {
    const curated = getCuratedArticles('ar').map((article) => article.slug)
    try {
      await dbConnect()
      const docs = await BlogPostModel.find({ ...visiblePostFilter('ar'), ...completeArabicPostFilter }, { slug: 1 }).lean()
      return [...new Set([...curated, ...docs.map((d) => d.slug)])]
    } catch {
      return curated
    }
  },
  ['post-slugs-ar', draftsVisible ? 'drafts-visible' : 'published-only', CURATED_VERSION],
  { revalidate: 300, tags: ['blog'] },
)
