import mongoose, { Schema, type Document } from 'mongoose'

export interface IBlogPost extends Document {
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
  published: boolean
  titleAr?: string
  excerptAr?: string
  bodyAr?: string[]
  /** optional Arabic-specific cover; when empty the Arabic pages fall back to `cover` */
  coverAr?: string
  publishedAr: boolean
  draft: boolean
  tags?: string[]
  tagsAr?: string[]
  focusKeyword?: string
  focusKeywordAr?: string
  secondaryKeywords?: string[]
  secondaryKeywordsAr?: string[]
  importSource?: string
  translationId?: string
  contentMarkdown?: string
  contentMarkdownAr?: string
  // SEO meta — English (fall back to title/excerpt when empty)
  metaTitle?: string
  metaDescription?: string
  metaKeywords?: string[]
  // SEO meta — Arabic (fall back to titleAr/excerptAr when empty)
  metaTitleAr?: string
  metaDescriptionAr?: string
  metaKeywordsAr?: string[]
}

const BlogPostSchema = new Schema<IBlogPost>(
  {
    slug: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    excerpt: { type: String, required: true },
    category: { type: String, required: true },
    categoryAr: { type: String },
    author: { type: String, required: true },
    date: { type: String, required: true },
    readingTime: { type: String, required: true },
    readingTimeAr: { type: String },
    body: [{ type: String }],
    cover: { type: String },
    published: { type: Boolean, default: true },
    titleAr: { type: String },
    excerptAr: { type: String },
    bodyAr: [{ type: String }],
    coverAr: { type: String },
    publishedAr: { type: Boolean, default: false },
    draft: { type: Boolean, default: false, index: true },
    tags: [{ type: String }],
    tagsAr: [{ type: String }],
    focusKeyword: { type: String },
    focusKeywordAr: { type: String },
    secondaryKeywords: [{ type: String }],
    secondaryKeywordsAr: [{ type: String }],
    importSource: { type: String },
    translationId: { type: String, index: true },
    contentMarkdown: { type: String },
    contentMarkdownAr: { type: String },
    metaTitle: { type: String },
    metaDescription: { type: String },
    metaKeywords: [{ type: String }],
    metaTitleAr: { type: String },
    metaDescriptionAr: { type: String },
    metaKeywordsAr: [{ type: String }],
  },
  { timestamps: true },
)

export default mongoose.models.BlogPost ||
  mongoose.model<IBlogPost>('BlogPost', BlogPostSchema)
