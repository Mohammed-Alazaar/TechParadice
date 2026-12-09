import mongoose, { Schema, type Document } from 'mongoose'

export interface IProduct extends Document {
  slug: string
  name: string
  website?: string
  cover?: string
  tech: string[]
  /** Lower comes first on /products. */
  order: number
  category: string
  tagline: string
  summary: string
  features: string[]
  tags: string[]
  launch?: string
  seoTitle?: string
  seoDescription?: string
  keywords: string[]
  published: boolean
  categoryAr?: string
  taglineAr?: string
  summaryAr?: string
  featuresAr: string[]
  tagsAr: string[]
  launchAr?: string
  seoTitleAr?: string
  seoDescriptionAr?: string
  keywordsAr: string[]
  publishedAr: boolean
}

const ProductSchema = new Schema<IProduct>(
  {
    slug: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    website: { type: String },
    cover: { type: String },
    tech: [{ type: String }],
    order: { type: Number, default: 100 },
    category: { type: String, required: true },
    tagline: { type: String, required: true },
    summary: { type: String, required: true },
    features: [{ type: String }],
    tags: [{ type: String }],
    launch: { type: String },
    seoTitle: { type: String },
    seoDescription: { type: String },
    keywords: [{ type: String }],
    published: { type: Boolean, default: true },
    categoryAr: { type: String },
    taglineAr: { type: String },
    summaryAr: { type: String },
    featuresAr: [{ type: String }],
    tagsAr: [{ type: String }],
    launchAr: { type: String },
    seoTitleAr: { type: String },
    seoDescriptionAr: { type: String },
    keywordsAr: [{ type: String }],
    publishedAr: { type: Boolean, default: false },
  },
  { timestamps: true },
)

export default mongoose.models.Product || mongoose.model<IProduct>('Product', ProductSchema)
