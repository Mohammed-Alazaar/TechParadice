import records from '@/content/b2b-seo-articles.json'

export type CuratedArticle = {
  translationId: string
  locale: 'en' | 'ar'
  slug: string
  title: string
  seoTitle: string
  metaDescription: string
  primaryKeyword: string
  secondaryKeywords: string[]
  category: string
  services: string[]
  markdown: string
  cover?: string
  status: 'published'
  canonicalPath: string
  publishedAt: string | null
  updatedAt: string | null
}

const articles = records as CuratedArticle[]

export function getCuratedArticles(locale: 'en' | 'ar') {
  return articles.filter((article) => article.locale === locale)
}

export function getCuratedArticle(locale: 'en' | 'ar', slug: string) {
  return articles.find((article) => article.locale === locale && article.slug === slug) ?? null
}

export function getCuratedTranslation(article: CuratedArticle) {
  return articles.find((candidate) => candidate.translationId === article.translationId && candidate.locale !== article.locale) ?? null
}
