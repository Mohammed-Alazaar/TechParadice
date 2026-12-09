import { unstable_cache } from 'next/cache'
import dbConnect from './mongodb'
import CaseStudyModel from './models/CaseStudy'
import { staticProjects } from '@/content/work/projects'
import { ensureContentMigrated, staticProjectToDoc } from './content-migration'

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

// Demonstration records from the original seed script. The one-time import in
// content-migration.ts deletes them; this filter also hides them until it runs.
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

// ---------------------------------------------------------------------------
// Portfolio projects are managed in the admin dashboard (Portfolio) and stored
// in the CaseStudy collection. The projects that used to live in
// src/content/work/projects.ts were imported once (see content-migration.ts);
// that file is now only a fallback for when the database can't be reached.
// ---------------------------------------------------------------------------

/** Pinned projects first (1, 2, …), then newest completion date first. */
function sortKey(s: { date?: string; year: string }) {
  if (s.date) return s.date
  return /^\d{4}$/.test(s.year) ? `${s.year}-00-00` : '0000'
}

type Sortable = { date?: string; year: string; pinned?: number | null }

export function sortStudies<T extends Sortable>(list: T[]): T[] {
  const pinOf = (s: T) => s.pinned || Infinity
  return [...list].sort((a, b) => pinOf(a) - pinOf(b) || sortKey(b).localeCompare(sortKey(a)))
}

const fallbackDocs = () =>
  staticProjects.map((p) => ({ _id: `static:${p.slug}`, ...staticProjectToDoc(p) }))

async function load<T>(query: () => Promise<T>, fallback: () => T): Promise<T> {
  try {
    await dbConnect()
    await ensureContentMigrated()
    return await query()
  } catch (err) {
    console.error('[portfolio] database unavailable, using built-in projects', err)
    return fallback()
  }
}

const getDbPortfolio = unstable_cache(
  async (): Promise<CaseStudy[]> =>
    load(
      async () => sortStudies((await CaseStudyModel.find(publishedEnglishStudyFilter).lean()).map(toStudy)),
      () => sortStudies(fallbackDocs().map(toStudy)),
    ),
  ['portfolio-v2'],
  { revalidate: 300, tags: ['portfolio'] },
)

const getDbArPortfolio = unstable_cache(
  async (): Promise<CaseStudyAr[]> =>
    load(
      async () => sortStudies((await CaseStudyModel.find(completeArabicStudyFilter).lean()).map(toArStudy)),
      () => sortStudies(fallbackDocs().map(toArStudy)),
    ),
  ['portfolio-ar-v2'],
  { revalidate: 300, tags: ['portfolio'] },
)

export async function getPortfolio(): Promise<CaseStudy[]> {
  return getDbPortfolio()
}

export async function getCaseStudy(slug: string): Promise<CaseStudy | null> {
  return (await getDbPortfolio()).find((s) => s.slug === slug) ?? null
}

export async function getAllCaseStudySlugs(): Promise<string[]> {
  return (await getDbPortfolio()).map((s) => s.slug)
}

export async function getArPortfolio(): Promise<CaseStudyAr[]> {
  return getDbArPortfolio()
}

export async function getArCaseStudy(slug: string): Promise<CaseStudyAr | null> {
  return (await getDbArPortfolio()).find((s) => s.slug === slug) ?? null
}

export async function getAllArCaseStudySlugs(): Promise<string[]> {
  return (await getDbArPortfolio()).map((s) => s.slug)
}
