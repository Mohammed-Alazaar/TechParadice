import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { Section, SectionHeading } from '@/components/ui/Section'
import { Badge } from '@/components/ui/Badge'
import { getArPortfolio, getPortfolio } from '@/lib/portfolio'
import { localizePortfolioIndustryAr, localizePortfolioServiceAr } from '@/lib/i18n/portfolio-ar'
import { workCoverUrl } from '@/lib/site-preview'

const copy = {
  en: {
    eyebrow: 'Selected work',
    title: 'Recent projects,',
    highlight: 'built for impact.',
    description: 'A selection of digital products and growth programmes shaped around real business goals.',
    viewAll: 'View all',
  },
  ar: {
    eyebrow: 'أعمال مختارة',
    title: 'مشاريع حديثة،',
    highlight: 'صُممت لتُحدث أثرًا.',
    description: 'مجموعة من المنتجات الرقمية وبرامج النمو المصممة حول أهداف عمل حقيقية.',
    viewAll: 'عرض الكل',
  },
}

async function getFeatured(locale: 'en' | 'ar') {
  if (locale === 'ar') {
    return (await getArPortfolio()).slice(0, 3).map((item) => ({
      slug: item.slug,
      client: item.client,
      title: item.titleAr,
      outcome: item.outcomeAr,
      industry: item.industryAr ?? localizePortfolioIndustryAr(item.industry),
      services: item.services.map(localizePortfolioServiceAr),
      cover: workCoverUrl(item),
    }))
  }
  return (await getPortfolio()).slice(0, 3).map((item) => ({
    slug: item.slug,
    client: item.client,
    title: item.title,
    outcome: item.outcome,
    industry: item.industry,
    services: item.services,
    cover: workCoverUrl(item),
  }))
}

export async function FeaturedWork({ locale = 'en' }: { locale?: 'en' | 'ar' }) {
  const t = copy[locale]
  const workHref = locale === 'ar' ? '/ar/work' : '/work'
  const featured = await getFeatured(locale)

  return (
    <Section tone="void">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading
          eyebrow={t.eyebrow}
          title={
            <>
              {t.title}{' '}
              <span className="text-teal">{t.highlight}</span>
            </>
          }
          description={t.description}
        />
        <Link
          href={workHref}
          className="inline-flex items-center gap-2 font-body text-[15px] font-semibold text-teal hover:underline"
        >
          {t.viewAll}
          <ArrowUpRight size={16} />
        </Link>
      </div>

      <ul className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {featured.map((item) => (
          <li key={item.slug}>
            <Link
              href={`${workHref}/${item.slug}`}
              className="group block overflow-hidden rounded-2xl border border-border-light bg-white transition-all duration-300 hover:-translate-y-1 hover:border-teal/40 dark:border-border-dark dark:bg-surface"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-br from-teal/20 via-neutral-100 to-white dark:via-surface dark:to-void">
                {item.cover ? (
                  <Image src={item.cover} alt={item.client} fill className="object-cover" sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="font-display text-[48px] font-extrabold tracking-tight text-void/10 dark:text-white/10">
                      {item.client}
                    </span>
                  </div>
                )}
                <div className="absolute end-4 top-4">
                  <Badge tone="teal">{item.outcome}</Badge>
                </div>
              </div>
              <div className="p-6">
                <p className="text-caption uppercase text-muted">{item.industry}</p>
                <h3 className="mt-2 font-display text-[20px] font-semibold text-void dark:text-white">
                  {item.title}
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {item.services.slice(0, 3).map((s) => (
                    <Badge key={s}>{s}</Badge>
                  ))}
                </div>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  )
}
