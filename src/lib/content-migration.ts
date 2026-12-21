import mongoose, { Schema } from 'mongoose'
import dbConnect from './mongodb'
import CaseStudyModel from './models/CaseStudy'
import ProductModel from './models/Product'
import { staticProjects, type StaticProject } from '@/content/work/projects'
import { products as staticProducts, type Product } from '@/content/products/products'

/**
 * One-time import of the Portfolio projects and Products that used to live in
 * code (src/content/...) into the database, so they can be managed from the
 * admin dashboard. Each step runs once per database and is then recorded in the
 * `contentmigrations` collection, so a project or product deleted in the
 * dashboard never comes back.
 */

const MigrationModel =
  (mongoose.models.ContentMigration as mongoose.Model<{ _id: string; ranAt: Date }>) ||
  mongoose.model<{ _id: string; ranAt: Date }>(
    'ContentMigration',
    new Schema<{ _id: string; ranAt: Date }>({ _id: String, ranAt: Date }),
  )

/** Demonstration case studies from the original seed script; never real client work. */
export const DEMO_CASE_STUDY_SLUGS = ['northwind-commerce', 'orbit-fintech-app', 'acacia-growth']

export function staticProjectToDoc(p: StaticProject) {
  return {
    slug: p.slug,
    client: p.client,
    title: p.title,
    industry: p.industry,
    services: p.services,
    timeline: 'Not publicly disclosed',
    year: p.date ? p.date.slice(0, 4) : (p.year ?? 'Not publicly disclosed'),
    outcome: p.outcome,
    ...(p.cover ? { cover: p.cover } : {}),
    challenge: p.challenge,
    approach: p.approach,
    solution: p.solution,
    results: p.results ?? [],
    published: true,
    website: p.website,
    date: p.date,
    pinned: p.pinned,
    summary: p.summary,
    tags: p.tags,
    seoTitle: p.seo.title,
    seoDescription: p.seo.description,
    keywords: p.seo.keywords,
    titleAr: p.ar.title,
    industryAr: p.ar.industry,
    outcomeAr: p.ar.outcome,
    summaryAr: p.ar.summary,
    challengeAr: p.ar.challenge,
    approachAr: p.ar.approach,
    solutionAr: p.ar.solution,
    resultsAr: p.ar.results ?? [],
    tagsAr: p.ar.tags,
    seoTitleAr: p.ar.seo.title,
    seoDescriptionAr: p.ar.seo.description,
    keywordsAr: p.ar.seo.keywords,
    publishedAr: true,
  }
}

export function staticProductToDoc(p: Product, index: number) {
  return {
    slug: p.slug,
    name: p.name,
    website: p.website,
    ...(p.cover ? { cover: p.cover } : {}),
    tech: p.tech,
    order: index + 1,
    category: p.category,
    tagline: p.tagline,
    summary: p.summary,
    features: p.features,
    tags: p.tags,
    launch: p.launch,
    seoTitle: p.seo.title,
    seoDescription: p.seo.description,
    keywords: p.seo.keywords,
    published: true,
    categoryAr: p.ar.category,
    taglineAr: p.ar.tagline,
    summaryAr: p.ar.summary,
    featuresAr: p.ar.features,
    tagsAr: p.ar.tags,
    launchAr: p.ar.launch,
    seoTitleAr: p.ar.seo.title,
    seoDescriptionAr: p.ar.seo.description,
    keywordsAr: p.ar.seo.keywords,
    publishedAr: true,
  }
}

async function runOnce(id: string, step: () => Promise<void>) {
  if (await MigrationModel.exists({ _id: id })) return
  await step()
  await MigrationModel.updateOne({ _id: id }, { $set: { ranAt: new Date() } }, { upsert: true })
}

async function migrate() {
  await dbConnect()

  await runOnce('portfolio-from-code-v1', async () => {
    // Drop only the known demo records; any other dashboard record is kept.
    await CaseStudyModel.deleteMany({ slug: { $in: DEMO_CASE_STUDY_SLUGS } })
    // The live site showed the code version of these projects, so it wins over
    // any older database record with the same slug.
    await CaseStudyModel.bulkWrite(
      staticProjects.map((p) => ({
        updateOne: {
          filter: { slug: p.slug },
          update: { $set: staticProjectToDoc(p), $unset: { testimonial: '', testimonialAr: '' } },
          upsert: true,
        },
      })),
    )
  })

  // DragLab was rewritten to lead with the marketing work (Dec 2026). Applied
  // separately so it also reaches databases where the first import already ran.
  await runOnce('draglab-marketing-v1', async () => {
    const p = staticProjects.find((x) => x.slug === 'draglab-germany')
    if (!p) return
    await CaseStudyModel.updateOne(
      { slug: p.slug },
      { $set: staticProjectToDoc(p), $unset: { testimonial: '', testimonialAr: '' } },
      { upsert: true },
    )
  })

  await runOnce('products-from-code-v1', async () => {
    await ProductModel.bulkWrite(
      staticProducts.map((p, i) => ({
        updateOne: { filter: { slug: p.slug }, update: { $set: staticProductToDoc(p, i) }, upsert: true },
      })),
    )
  })

  // Projects and products added to the code after the first import. Each one
  // is inserted once; if it already exists (or is later edited or deleted in
  // the dashboard) the dashboard version is kept.
  await addOnce('solenne-estates-v1', 'solenne-estates')
}

async function addOnce(id: string, slug: string) {
  await runOnce(id, async () => {
    const project = staticProjects.find((p) => p.slug === slug)
    if (project) {
      await CaseStudyModel.updateOne(
        { slug },
        { $setOnInsert: staticProjectToDoc(project) },
        { upsert: true },
      )
    }
    const index = staticProducts.findIndex((p) => p.slug === slug)
    if (index !== -1) {
      await ProductModel.updateOne(
        { slug },
        { $setOnInsert: staticProductToDoc(staticProducts[index], index) },
        { upsert: true },
      )
    }
  })
}

let pending: Promise<void> | null = null

/** Runs the one-time import if it hasn't run yet. Safe to call on every read. */
export function ensureContentMigrated(): Promise<void> {
  if (!pending) {
    pending = migrate().catch((err) => {
      pending = null
      throw err
    })
  }
  return pending
}
