import { unstable_cache } from 'next/cache'
import dbConnect from './mongodb'
import CaseStudyModel from './models/CaseStudy'
import { staticProjects, type StaticProject } from '@/content/work/projects'

export type CaseStudy = {
  _id: string
  slug: string
  client: string
  title: string
  industry: string
  services: string[]
  timeline: string
  year: string
  outcome: string
  cover?: string
  challenge: string
  approach: string[]
  solution: string[]
  results: { value: string; label: string }[]
  testimonial?: { quote: string; author: string; role: string }
  published: boolean
  /** same document also carries the Arabic publish flag */
  publishedAr?: boolean
  /** Live client website; used for the homepage preview and "Visit website" link. */
  website?: string
  /** ISO completion date (YYYY-MM-DD). */
  date?: string
  summary?: string
  tags?: string[]
  seoTitle?: string
  seoDescription?: string
  keywords?: string[]
  /** Pin to the top of /work: 1 = first, 2 = second. */
  pinned?: number
}

export type CaseStudyAr = {
  _id: string
  slug: string
  client: string
  title: string
  titleAr: string
  industry: string
  services: string[]
  timeline: string
  year: string
  outcome: string
  outcomeAr: string
  cover?: string
  challengeAr: string
  approachAr: string[]
  solutionAr: string[]
  resultsAr: { value: string; label: string }[]
  testimonialAr?: { quote: string; author: string; role: string }
  publishedAr: boolean
  /** same document also carries the English publish flag */
  published?: boolean
  website?: string
  date?: string
  industryAr?: string
  summaryAr?: string
  tagsAr?: string[]
  seoTitleAr?: string
  seoDescriptionAr?: string
  keywordsAr?: string[]
  pinned?: number
}

function toStudy(doc: any): CaseStudy {
  return { ...doc, _id: doc._id?.toString() }
}

function toArStudy(doc: any): CaseStudyAr {
  return { ...doc, _id: doc._id?.toString() }
}

// Older databases may still mark these demonstration records as published.
// They are not verified client work, so public reads exclude them even before
// the revised seed safely sets their publish flags to false.
const unverifiedLegacyStudySlugs = ['northwind-commerce', 'orbit-fintech-app', 'acacia-growth']

const publishedEnglishStudyFilter = {
  published: true,
  slug: { $nin: unverifiedLegacyStudySlugs },
}

const completeArabicStudyFilter = {
  publishedAr: true,
  slug: { $nin: unverifiedLegacyStudySlugs },
  titleAr: { $type: 'string', $ne: '' },
  outcomeAr: { $type: 'string', $ne: '' },
  challengeAr: { $type: 'string', $ne: '' },
  'approachAr.0': { $exists: true },
  'solutionAr.0': { $exists: true },
}

const getDbPortfolio = unstable_cache(
  async (): Promise<CaseStudy[]> => {
    try {
      await dbConnect()
      const docs = await CaseStudyModel.find(publishedEnglishStudyFilter).sort({ year: -1 }).lean()
      return docs.map(toStudy)
    } catch {
      return []
    }
  },
  ['portfolio'],
  { revalidate: 300, tags: ['portfolio'] },
)

const getDbCaseStudy = unstable_cache(
  async (slug: string): Promise<CaseStudy | null> => {
    try {
      await dbConnect()
      const doc = await CaseStudyModel.findOne({ $and: [{ slug }, publishedEnglishStudyFilter] }).lean()
      return doc ? toStudy(doc) : null
    } catch {
      return null
    }
  },
  ['case-study'],
  { revalidate: 300, tags: ['portfolio'] },
)

const getAllDbCaseStudySlugs = unstable_cache(
  async (): Promise<string[]> => {
    try {
      await dbConnect()
      const docs = await CaseStudyModel.find(publishedEnglishStudyFilter, { slug: 1 }).lean()
      return docs.map((d) => d.slug)
    } catch {
      return []
    }
  },
  ['case-study-slugs'],
  { revalidate: 300, tags: ['portfolio'] },
)

const getDbArPortfolio = unstable_cache(
  async (): Promise<CaseStudyAr[]> => {
    try {
      await dbConnect()
      const docs = await CaseStudyModel.find(completeArabicStudyFilter).sort({ year: -1 }).lean()
      return docs.map(toArStudy)
    } catch {
      return []
    }
  },
  ['portfolio-ar'],
  { revalidate: 300, tags: ['portfolio'] },
)

const getDbArCaseStudy = unstable_cache(
  async (slug: string): Promise<CaseStudyAr | null> => {
    try {
      await dbConnect()
      const doc = await CaseStudyModel.findOne({ $and: [{ slug }, completeArabicStudyFilter] }).lean()
      return doc ? toArStudy(doc) : null
    } catch {
      return null
    }
  },
  ['case-study-ar'],
  { revalidate: 300, tags: ['portfolio'] },
)

const getAllDbArCaseStudySlugs = unstable_cache(
  async (): Promise<string[]> => {
    try {
      await dbConnect()
      const docs = await CaseStudyModel.find(completeArabicStudyFilter, { slug: 1 }).lean()
      return docs.map((d) => d.slug)
    } catch {
      return []
    }
  },
  ['case-study-slugs-ar'],
  { revalidate: 300, tags: ['portfolio'] },
)

// ---------------------------------------------------------------------------
// Projects kept in code (src/content/work/projects.ts) are merged with the
// records managed in the admin dashboard. A dashboard record wins when both
// use the same slug. Lists are ordered newest first by completion date.
// ---------------------------------------------------------------------------

function staticToStudy(p: StaticProject): CaseStudy {
  return {
    _id: `static:${p.slug}`,
    slug: p.slug,
    client: p.client,
    title: p.title,
    industry: p.industry,
    services: p.services,
    timeline: 'Not publicly disclosed',
    year: p.date ? p.date.slice(0, 4) : (p.year ?? 'Not publicly disclosed'),
    outcome: p.outcome,
    cover: p.cover,
    challenge: p.challenge,
    approach: p.approach,
    solution: p.solution,
    results: p.results ?? [],
    published: true,
    publishedAr: true,
    website: p.website,
    date: p.date,
    summary: p.summary,
    tags: p.tags,
    seoTitle: p.seo.title,
    seoDescription: p.seo.description,
    keywords: p.seo.keywords,
    pinned: p.pinned,
  }
}

function staticToArStudy(p: StaticProject): CaseStudyAr {
  return {
    _id: `static:${p.slug}`,
    slug: p.slug,
    client: p.client,
    title: p.title,
    titleAr: p.ar.title,
    industry: p.industry,
    industryAr: p.ar.industry,
    services: p.services,
    timeline: 'Not publicly disclosed',
    year: p.date ? p.date.slice(0, 4) : (p.year ?? 'Not publicly disclosed'),
    outcome: p.outcome,
    outcomeAr: p.ar.outcome,
    cover: p.cover,
    challengeAr: p.ar.challenge,
    approachAr: p.ar.approach,
    solutionAr: p.ar.solution,
    resultsAr: p.ar.results ?? [],
    publishedAr: true,
    published: true,
    website: p.website,
    date: p.date,
    summaryAr: p.ar.summary,
    tagsAr: p.ar.tags,
    seoTitleAr: p.ar.seo.title,
    seoDescriptionAr: p.ar.seo.description,
    keywordsAr: p.ar.seo.keywords,
    pinned: p.pinned,
  }
}

function sortKey(s: { date?: string; year: string }) {
  if (s.date) return s.date
  return /^\d{4}$/.test(s.year) ? `${s.year}-00-00` : '0000'
}

type Sortable = { slug: string; date?: string; year: string; pinned?: number }

function mergeStudies<T extends Sortable>(db: T[], local: T[]): T[] {
  const dbSlugs = new Set(db.map((s) => s.slug))
  const pins = new Map(local.filter((s) => s.pinned).map((s) => [s.slug, s.pinned as number]))
  const pinOf = (s: T) => s.pinned ?? pins.get(s.slug) ?? Infinity
  return [...db, ...local.filter((s) => !dbSlugs.has(s.slug))].sort(
    (a, b) => pinOf(a) - pinOf(b) || sortKey(b).localeCompare(sortKey(a)),
  )
}

const staticEn = () => staticProjects.map(staticToStudy)
const staticAr = () => staticProjects.map(staticToArStudy)

export async function getPortfolio(): Promise<CaseStudy[]> {
  return mergeStudies(await getDbPortfolio(), staticEn())
}

export async function getCaseStudy(slug: string): Promise<CaseStudy | null> {
  const db = await getDbCaseStudy(slug)
  if (db) return db
  return staticEn().find((s) => s.slug === slug) ?? null
}

export async function getAllCaseStudySlugs(): Promise<string[]> {
  const db = await getAllDbCaseStudySlugs()
  return Array.from(new Set([...db, ...staticProjects.map((p) => p.slug)]))
}

export async function getArPortfolio(): Promise<CaseStudyAr[]> {
  return mergeStudies(await getDbArPortfolio(), staticAr())
}

export async function getArCaseStudy(slug: string): Promise<CaseStudyAr | null> {
  const db = await getDbArCaseStudy(slug)
  if (db) return db
  return staticAr().find((s) => s.slug === slug) ?? null
}

export async function getAllArCaseStudySlugs(): Promise<string[]> {
  const db = await getAllDbArCaseStudySlugs()
  return Array.from(new Set([...db, ...staticProjects.map((p) => p.slug)]))
}
