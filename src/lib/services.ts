import { unstable_cache } from 'next/cache'
import type { LucideIcon } from 'lucide-react'
import {
  Activity,
  BarChart3,
  BookOpen,
  Bot,
  CalendarCheck,
  Code2,
  FileText,
  Headphones,
  Megaphone,
  Palette,
  Phone,
  Search,
  Smartphone,
  TrendingUp,
  Users,
} from 'lucide-react'
import dbConnect from './mongodb'
import ServiceModel from './models/Service'
import { DEFAULT_SERVICES } from './default-services'

export const ICON_MAP: Record<string, LucideIcon> = {
  Activity,
  BarChart3,
  BookOpen,
  Bot,
  CalendarCheck,
  Code2,
  FileText,
  Headphones,
  Megaphone,
  Palette,
  Phone,
  Search,
  Smartphone,
  TrendingUp,
  Users,
}

export type Service = {
  _id: string
  slug: string
  name: string
  short: string
  value: string
  icon: LucideIcon
  iconName: string
  deliverables: string[]
  process: { step: string; detail: string }[]
  tools: string[]
  faqs: { q: string; a: string }[]
  pairsWith: string[]
  order: number
  nameAr?: string
  shortAr?: string
  valueAr?: string
  deliverablesAr?: string[]
  processAr?: { step: string; detail: string }[]
  faqsAr?: { q: string; a: string }[]
}

export type ArabicService = Service & {
  nameAr: string
  shortAr: string
  valueAr: string
  deliverablesAr: string[]
  processAr: { step: string; detail: string }[]
  faqsAr: { q: string; a: string }[]
}

// icon is a React component (non-serializable) — cache raw DB docs, add icon at call site
type RawService = Omit<Service, 'icon'>

const defaultServices: RawService[] = DEFAULT_SERVICES.map((service) => ({
  ...service,
  _id: `default-${service.slug}`,
}))

const getRawServices = unstable_cache(
  async (): Promise<RawService[]> => {
    try {
      await dbConnect()
      const docs = await ServiceModel.find({}).sort({ order: 1 }).lean()
      const services = new Map(defaultServices.map((service) => [service.slug, service]))
      docs.map(toRaw).forEach((service) => services.set(service.slug, service))
      return [...services.values()].sort((a, b) => a.order - b.order)
    } catch {
      return defaultServices
    }
  },
  ['services'],
  { revalidate: 300, tags: ['services'] },
)

const getRawService = unstable_cache(
  async (slug: string): Promise<RawService | null> => {
    try {
      await dbConnect()
      const doc = await ServiceModel.findOne({ slug }).lean()
      return doc ? toRaw(doc) : defaultServices.find((service) => service.slug === slug) ?? null
    } catch {
      return defaultServices.find((service) => service.slug === slug) ?? null
    }
  },
  ['service'],
  { revalidate: 300, tags: ['services'] },
)

export const getAllServiceSlugs = unstable_cache(
  async (): Promise<string[]> => {
    try {
      await dbConnect()
      const docs = await ServiceModel.find({}, { slug: 1 }).lean()
      return [...new Set([...DEFAULT_SERVICES.map((service) => service.slug), ...docs.map((d: any) => d.slug)])]
    } catch {
      return DEFAULT_SERVICES.map((service) => service.slug)
    }
  },
  ['service-slugs'],
  { revalidate: 300, tags: ['services'] },
)

function toRaw(doc: any): RawService {
  return { ...doc, _id: doc._id?.toString() }
}

function addIcon(raw: RawService): Service {
  return { ...raw, icon: ICON_MAP[raw.iconName] ?? Code2 }
}

export async function getServices(): Promise<Service[]> {
  return (await getRawServices()).map(addIcon)
}

export async function getService(slug: string): Promise<Service | null> {
  const raw = await getRawService(slug)
  return raw ? addIcon(raw) : null
}

function hasArabicCopy(service: Service): service is ArabicService {
  return Boolean(
    service.nameAr?.trim() &&
      service.shortAr?.trim() &&
      service.valueAr?.trim() &&
      service.deliverablesAr?.length &&
      service.processAr?.length &&
      service.faqsAr?.length,
  )
}

export async function getArServices(): Promise<ArabicService[]> {
  return (await getServices()).filter(hasArabicCopy)
}

export async function getArService(slug: string): Promise<ArabicService | null> {
  const service = await getService(slug)
  return service && hasArabicCopy(service) ? service : null
}
