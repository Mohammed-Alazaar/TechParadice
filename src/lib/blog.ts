import { unstable_cache } from 'next/cache'
import dbConnect from './mongodb'
import BlogPostModel from './models/BlogPost'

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
}

function toPost(doc: any): BlogPost {
  return { ...doc, _id: doc._id?.toString() }
}

function toArPost(doc: any): BlogPostAr {
  return { ...doc, _id: doc._id?.toString() }
}

const completeArabicPostFilter = {
  titleAr: { $type: 'string', $ne: '' },
  excerptAr: { $type: 'string', $ne: '' },
  'bodyAr.0': { $exists: true },
}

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
    try {
      await dbConnect()
      const docs = await BlogPostModel.find(visiblePostFilter('en')).sort({ date: -1 }).lean()
      return docs.map(toPost)
    } catch {
      return []
    }
  },
  ['posts', draftsVisible ? 'drafts-visible' : 'published-only'],
  { revalidate: 300, tags: ['blog'] },
)

export const getPost = unstable_cache(
  async (slug: string): Promise<BlogPost | null> => {
    try {
      await dbConnect()
      const doc = await BlogPostModel.findOne({ slug, ...visiblePostFilter('en') }).lean()
      return doc ? toPost(doc) : null
    } catch {
      return null
    }
  },
  ['post', draftsVisible ? 'drafts-visible' : 'published-only'],
  { revalidate: 300, tags: ['blog'] },
)

export const getAllPostSlugs = unstable_cache(
  async (): Promise<string[]> => {
    try {
      await dbConnect()
      const docs = await BlogPostModel.find(visiblePostFilter('en'), { slug: 1 }).lean()
      return docs.map((d) => d.slug)
    } catch {
      return []
    }
  },
  ['post-slugs', draftsVisible ? 'drafts-visible' : 'published-only'],
  { revalidate: 300, tags: ['blog'] },
)

export const getArPosts = unstable_cache(
  async (): Promise<BlogPostAr[]> => {
    try {
      await dbConnect()
      const docs = await BlogPostModel.find({ ...visiblePostFilter('ar'), ...completeArabicPostFilter }).sort({ date: -1 }).lean()
      return docs.map(toArPost)
    } catch {
      return []
    }
  },
  ['posts-ar', draftsVisible ? 'drafts-visible' : 'published-only'],
  { revalidate: 300, tags: ['blog'] },
)

export const getArPost = unstable_cache(
  async (slug: string): Promise<BlogPostAr | null> => {
    try {
      await dbConnect()
      const doc = await BlogPostModel.findOne({ slug, ...visiblePostFilter('ar'), ...completeArabicPostFilter }).lean()
      return doc ? toArPost(doc) : null
    } catch {
      return null
    }
  },
  ['post-ar', draftsVisible ? 'drafts-visible' : 'published-only'],
  { revalidate: 300, tags: ['blog'] },
)

export const getAllArPostSlugs = unstable_cache(
  async (): Promise<string[]> => {
    try {
      await dbConnect()
      const docs = await BlogPostModel.find({ ...visiblePostFilter('ar'), ...completeArabicPostFilter }, { slug: 1 }).lean()
      return docs.map((d) => d.slug)
    } catch {
      return []
    }
  },
  ['post-slugs-ar', draftsVisible ? 'drafts-visible' : 'published-only'],
  { revalidate: 300, tags: ['blog'] },
)
