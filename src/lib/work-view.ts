import type { CaseStudy, CaseStudyAr } from './portfolio'
import type { WorkCardItem } from '@/components/work/WorkGrid'
import type { WorkDetailData, WorkNavItem } from '@/components/work/WorkDetail'
import { displayHost, sitePreviewUrl, workCoverUrl } from './site-preview'
import {
  localizePortfolioIndustryAr,
  localizePortfolioServiceAr,
} from './i18n/portfolio-ar'

const UNDISCLOSED = 'Not publicly disclosed'

/** "November 2026" / "نوفمبر 2026", falling back to the year field. */
export function formatCompleted(study: { date?: string; year: string }, locale: 'en' | 'ar') {
  if (study.date) {
    const d = new Date(`${study.date}T00:00:00Z`)
    if (!Number.isNaN(d.getTime())) {
      return new Intl.DateTimeFormat(locale === 'ar' ? 'ar-u-nu-latn' : 'en-US', {
        month: 'long',
        year: 'numeric',
        timeZone: 'UTC',
      }).format(d)
    }
  }
  if (study.year === UNDISCLOSED) return locale === 'ar' ? 'غير معلن' : UNDISCLOSED
  return study.year
}

export function toEnCard(s: CaseStudy): WorkCardItem {
  return {
    slug: s.slug,
    href: `/work/${s.slug}`,
    client: s.client,
    title: s.title,
    summary: s.summary,
    meta: `${s.industry} · ${formatCompleted(s, 'en')}`,
    services: s.services.map((x) => ({ key: x, label: x })),
    tags: s.tags ?? [],
    cover: workCoverUrl(s),
    host: s.website ? displayHost(s.website) : undefined,
  }
}

export function toArCard(s: CaseStudyAr): WorkCardItem {
  const industry = s.industryAr ?? localizePortfolioIndustryAr(s.industry)
  return {
    slug: s.slug,
    href: `/ar/work/${s.slug}`,
    client: s.client,
    title: s.titleAr,
    summary: s.summaryAr,
    meta: `${industry} · ${formatCompleted(s, 'ar')}`,
    services: s.services.map((x) => ({ key: x, label: localizePortfolioServiceAr(x) })),
    tags: s.tagsAr ?? [],
    cover: workCoverUrl(s),
    host: s.website ? displayHost(s.website) : undefined,
  }
}

function nav(list: WorkCardItem[], slug: string) {
  const i = list.findIndex((p) => p.slug === slug)
  if (i === -1 || list.length < 2) return {}
  const pick = (c: WorkCardItem): WorkNavItem => ({ href: c.href, client: c.client, title: c.title, cover: c.cover, host: c.host })
  return {
    prev: i > 0 ? pick(list[i - 1]) : undefined,
    next: i < list.length - 1 ? pick(list[i + 1]) : undefined,
  }
}

function previews(s: { cover?: string; website?: string }) {
  return {
    desktopSrc: s.cover ?? (s.website ? sitePreviewUrl(s.website, 'desktop') : undefined),
    mobileSrc: s.website ? sitePreviewUrl(s.website, 'mobile') : undefined,
  }
}

function firstSentence(text: string) {
  const m = text.match(/^.+?[.!?؟](\s|$)/)
  return (m ? m[0] : text).trim()
}

export function toEnDetail(s: CaseStudy, all: CaseStudy[]): WorkDetailData {
  return {
    client: s.client,
    title: s.title,
    summary: s.summary ?? firstSentence(s.challenge),
    industry: s.industry,
    services: s.services,
    tags: s.tags ?? [],
    completed: formatCompleted(s, 'en'),
    website: s.website,
    host: s.website ? displayHost(s.website) : undefined,
    ...previews(s),
    outcome: s.outcome,
    challenge: s.challenge,
    approach: s.approach,
    solution: s.solution,
    results: s.results ?? [],
    testimonial: s.testimonial?.quote ? s.testimonial : undefined,
    ...nav(all.map(toEnCard), s.slug),
  }
}

export function toArDetail(s: CaseStudyAr, all: CaseStudyAr[]): WorkDetailData {
  return {
    client: s.client,
    title: s.titleAr,
    summary: s.summaryAr ?? firstSentence(s.challengeAr),
    industry: s.industryAr ?? localizePortfolioIndustryAr(s.industry),
    services: s.services.map(localizePortfolioServiceAr),
    tags: s.tagsAr ?? [],
    completed: formatCompleted(s, 'ar'),
    website: s.website,
    host: s.website ? displayHost(s.website) : undefined,
    ...previews(s),
    outcome: s.outcomeAr,
    challenge: s.challengeAr,
    approach: s.approachAr ?? [],
    solution: s.solutionAr ?? [],
    results: s.resultsAr ?? [],
    testimonial: s.testimonialAr?.quote ? s.testimonialAr : undefined,
    ...nav(all.map(toArCard), s.slug),
  }
}
