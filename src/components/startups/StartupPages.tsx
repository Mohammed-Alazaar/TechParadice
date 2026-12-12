import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Check } from 'lucide-react'
import { PageHero } from '@/components/sections/PageHero'
import { Section, SectionHeading } from '@/components/ui/Section'
import { CtaBanner } from '@/components/sections/CtaBanner'
import { Faq } from '@/components/sections/Faq'
import { buildMetadata } from '@/lib/seo'
import { ldJson } from '@/lib/utils'
import { pageGraph, serviceNode, breadcrumbNode, webPageNode, localeUrl } from '@/lib/schema'
import { getCuratedArticle } from '@/lib/b2b-articles'
import { startupCountries, getStartupCountry, type StartupCountry } from '@/content/startups/countries'
import {
  startupServices,
  getStartupService,
  localFactorLabels,
  type StartupService,
} from '@/content/startups/services'
import { startupArticlesByService } from '@/content/startups/articles'

type Locale = 'en' | 'ar'

const prefix = (locale: Locale) => (locale === 'ar' ? '/ar' : '')

const t = {
  hubEyebrow: { en: 'Startups · Gulf & Middle East', ar: 'الشركات الناشئة · الخليج والشرق الأوسط' },
  hubTitle: { en: 'Marketing, websites and software for startups', ar: 'تسويق ومواقع وبرمجيات للشركات الناشئة' },
  hubTitleAccent: { en: 'across 12 countries.', ar: 'في 12 دولة.' },
  hubDescription: {
    en: 'We help founders in the Gulf and the wider Middle East launch and grow: a startup marketing agency, website development, custom software and mobile apps, in Arabic and English.',
    ar: 'نساعد المؤسسين في الخليج والشرق الأوسط على الإطلاق والنمو: وكالة تسويق للشركات الناشئة، وتصميم وتطوير المواقع، وبرمجة الأنظمة، وتطبيقات الجوال، بالعربية والإنجليزية.',
  },
  hubMetaTitle: {
    en: 'Digital Agency for Startups in the Gulf & Middle East',
    ar: 'شركة تسويق وبرمجة للشركات الناشئة في الخليج والشرق الأوسط',
  },
  hubMetaDescription: {
    en: 'Startup marketing agency, website development, software and app development for founders in the UAE, Saudi Arabia, Qatar, Kuwait, Bahrain, Oman, Egypt, Jordan and more.',
    ar: 'وكالة تسويق وتصميم مواقع وبرمجة أنظمة وتطبيقات للشركات الناشئة في الإمارات والسعودية وقطر والكويت والبحرين وعُمان ومصر والأردن وغيرها.',
  },
  countriesEyebrow: { en: 'Countries', ar: 'الدول' },
  countriesTitle: { en: 'Choose your market', ar: 'اختر سوقك' },
  countriesDescription: {
    en: 'Each market has its own language mix, payment methods, data rules and channels. Pick your country to see how we plan for it.',
    ar: 'لكل سوق مزيجه الخاص من اللغات ووسائل الدفع وقواعد البيانات والقنوات. اختر دولتك لترى كيف نخطط لها.',
  },
  servicesEyebrow: { en: 'What we do for startups', ar: 'ما نقدمه للشركات الناشئة' },
  gcc: { en: 'Gulf (GCC)', ar: 'دول الخليج' },
  mashreq: { en: 'Levant & Iraq', ar: 'بلاد الشام والعراق' },
  'north-africa': { en: 'North Africa', ar: 'شمال أفريقيا' },
  requestAudit: { en: 'Request a free audit', ar: 'اطلب تدقيقاً مجانياً' },
  talk: { en: 'Talk to us', ar: 'تواصل معنا' },
  localEyebrow: { en: 'Local market', ar: 'السوق المحلي' },
  localTitle: (c: StartupCountry, l: Locale) =>
    l === 'en' ? `Built for the ${c.name} market` : `مصمم لسوق ${c.nameAr}`,
  deliverablesEyebrow: { en: 'What you get', ar: 'ما ستحصل عليه' },
  processEyebrow: { en: 'How we work', ar: 'طريقة عملنا' },
  processTitle: { en: 'A clear process from first call to launch', ar: 'مسار واضح من أول مكالمة حتى الإطلاق' },
  faqEyebrow: { en: 'FAQ', ar: 'الأسئلة الشائعة' },
  readEyebrow: { en: 'Founder guides', ar: 'أدلة للمؤسسين' },
  readTitle: { en: 'Read before you hire', ar: 'اقرأ قبل أن تتعاقد' },
  moreEyebrow: { en: 'Keep exploring', ar: 'تابع الاستكشاف' },
  sameCountry: (c: StartupCountry, l: Locale) =>
    l === 'en' ? `More for startups in ${c.inEn}` : `المزيد للشركات الناشئة في ${c.inAr}`,
  otherCountries: { en: 'The same service in other countries', ar: 'الخدمة نفسها في دول أخرى' },
  relatedServices: { en: 'Related services', ar: 'خدمات ذات صلة' },
  allCountries: { en: 'All startup markets', ar: 'كل أسواق الشركات الناشئة' },
  cities: { en: 'Cities we work with', ar: 'مدن نعمل معها' },
  startups: { en: 'Startups', ar: 'الشركات الناشئة' },
}

const pick = (v: { en: string; ar: string }, l: Locale) => v[l]

function Arrow({ locale, size = 15, className = '' }: { locale: Locale; size?: number; className?: string }) {
  return <ArrowRight size={size} className={`${locale === 'ar' ? 'rotate-180' : ''} ${className}`} />
}

function HeroButtons({ locale }: { locale: Locale }) {
  const p = prefix(locale)
  return (
    <div className="flex flex-wrap gap-3">
      <Link
        href={`${p}/free-audit`}
        className="inline-flex items-center gap-2 rounded-lg bg-teal px-5 py-2.5 text-[15px] font-semibold text-void transition-colors hover:bg-teal-dark"
      >
        {pick(t.requestAudit, locale)} <Arrow locale={locale} size={16} />
      </Link>
      <Link
        href={`${p}/contact`}
        className="inline-flex items-center gap-2 rounded-lg border border-void/20 px-5 py-2.5 text-[15px] font-semibold text-void/80 transition-colors hover:border-void/40 hover:text-void dark:border-white/20 dark:text-white/80 dark:hover:border-white/40 dark:hover:text-white"
      >
        {pick(t.talk, locale)}
      </Link>
    </div>
  )
}

function LinkCard({ href, title, body, locale }: { href: string; title: string; body?: string; locale: Locale }) {
  return (
    <Link
      href={href}
      className="group flex h-full items-start justify-between gap-4 rounded-xl border border-border-light bg-white p-5 transition-all hover:border-teal/50 dark:border-border-dark dark:bg-surface"
    >
      <span>
        <span className="block font-display text-[15px] font-semibold text-void group-hover:text-teal dark:text-white">{title}</span>
        {body ? <span className="mt-1 block text-[13px] leading-relaxed text-void/60 dark:text-white/55">{body}</span> : null}
      </span>
      <Arrow locale={locale} className="mt-1 shrink-0 text-muted transition-colors group-hover:text-teal" />
    </Link>
  )
}

function faqNode(locale: Locale, path: string, faqs: { q: string; a: string }[]) {
  return {
    '@type': 'FAQPage',
    '@id': `${localeUrl(locale, path)}#faq`,
    inLanguage: locale,
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }
}

function GuideLinks({ slugs, locale }: { slugs: string[]; locale: Locale }) {
  const articles = slugs.map((slug) => getCuratedArticle(locale, slug)).filter(Boolean)
  if (!articles.length) return null
  return (
    <Section tone="void">
      <SectionHeading eyebrow={pick(t.readEyebrow, locale)} title={pick(t.readTitle, locale)} />
      <ul className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
        {articles.map((article) => (
          <li key={article!.slug}>
            <LinkCard href={article!.canonicalPath} title={article!.title} body={article!.metaDescription} locale={locale} />
          </li>
        ))}
      </ul>
    </Section>
  )
}

/* -------------------------------------------------------------------------- */
/* Hub: /startups                                                              */
/* -------------------------------------------------------------------------- */

export function startupsHubMetadata(locale: Locale): Metadata {
  return buildMetadata({
    title: pick(t.hubMetaTitle, locale),
    description: pick(t.hubMetaDescription, locale),
    path: `${prefix(locale)}/startups`,
    alternatePath: locale === 'ar' ? '/startups' : '/ar/startups',
    locale,
  })
}

export function StartupsHub({ locale }: { locale: Locale }) {
  const p = prefix(locale)
  const regions = ['gcc', 'mashreq', 'north-africa'] as const
  const jsonLd = pageGraph(
    webPageNode({
      locale,
      pagePath: '/startups',
      name: pick(t.hubMetaTitle, locale),
      description: pick(t.hubMetaDescription, locale),
      type: 'CollectionPage',
    }),
    breadcrumbNode(locale, '/startups', [[pick(t.startups, locale), '/startups']]),
  )

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(jsonLd) }} />
      <PageHero
        eyebrow={pick(t.hubEyebrow, locale)}
        title={
          <>
            {pick(t.hubTitle, locale)} <span className="text-teal">{pick(t.hubTitleAccent, locale)}</span>
          </>
        }
        description={pick(t.hubDescription, locale)}
      >
        <HeroButtons locale={locale} />
      </PageHero>

      <Section tone="void" className="pt-0">
        <SectionHeading eyebrow={pick(t.servicesEyebrow, locale)} title={locale === 'en' ? 'Four ways we help founders' : 'أربع طرق نساعد بها المؤسسين'} />
        <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {startupServices.map((service) => (
            <li key={service.slug} className="rounded-xl border border-border-light bg-white p-5 dark:border-border-dark dark:bg-surface">
              <p className="font-display text-[16px] font-semibold text-void dark:text-white">{service[locale].label}</p>
              <ul className="mt-3 space-y-1.5">
                {service[locale].deliverables.map((d) => (
                  <li key={d.title} className="flex items-start gap-2 text-[14px] text-void/70 dark:text-white/65">
                    <Check size={14} className="mt-1 shrink-0 text-teal" /> {d.title}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="surface">
        <SectionHeading
          eyebrow={pick(t.countriesEyebrow, locale)}
          title={pick(t.countriesTitle, locale)}
          description={pick(t.countriesDescription, locale)}
        />
        {regions.map((region) => (
          <div key={region} className="mt-10">
            <h3 className="font-display text-[13px] font-semibold uppercase tracking-[1.5px] text-teal">{pick(t[region], locale)}</h3>
            <ul className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {startupCountries
                .filter((c) => c.region === region)
                .map((c) => (
                  <li key={c.slug} className="rounded-xl border border-border-light bg-white p-5 dark:border-border-dark dark:bg-void">
                    <Link href={`${p}/startups/${c.slug}`} className="font-display text-[17px] font-semibold text-void hover:text-teal dark:text-white">
                      {locale === 'en' ? c.name : c.nameAr}
                    </Link>
                    <ul className="mt-3 space-y-1.5 text-[13px]">
                      {startupServices.map((s) => (
                        <li key={s.slug}>
                          <Link href={`${p}/startups/${c.slug}/${s.slug}`} className="text-void/65 hover:text-teal dark:text-white/60">
                            {s[locale].label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
            </ul>
          </div>
        ))}
      </Section>

      <GuideLinks slugs={startupArticlesByService.hub} locale={locale} />

      <CtaBanner
        heading={locale === 'en' ? 'Starting something new?' : 'هل تبدأ مشروعاً جديداً؟'}
        body={
          locale === 'en'
            ? 'Tell us about your product, market and stage. We will recommend a practical first step and a clear budget.'
            : 'أخبرنا عن منتجك وسوقك ومرحلتك، وسنوصي بخطوة أولى عملية وميزانية واضحة.'
        }
        ctaHref={`${p}/free-audit`}
        ctaLabel={pick(t.requestAudit, locale)}
        secondaryHref={`${p}/contact`}
        secondaryLabel={pick(t.talk, locale)}
      />
    </>
  )
}

/* -------------------------------------------------------------------------- */
/* Country: /startups/[country]                                                */
/* -------------------------------------------------------------------------- */

export function startupCountryParams() {
  return startupCountries.map((c) => ({ country: c.slug }))
}

function countryCopy(c: StartupCountry, locale: Locale) {
  return locale === 'en'
    ? {
        title: `Digital Agency for Startups in ${c.inEn}`,
        description: `Marketing, website development, custom software and mobile apps for startups in ${c.inEn}. Bilingual Arabic and English, built for ${c.cities.map((x) => x.en).join(', ')}.`,
        h1a: 'Launch and grow your startup',
        h1b: `in ${c.inEn}.`,
      }
    : {
        title: `شركة تسويق وبرمجة للشركات الناشئة في ${c.inAr}`,
        description: `تسويق وتصميم مواقع وبرمجة أنظمة وتطبيقات جوال للشركات الناشئة في ${c.inAr}، بالعربية والإنجليزية، لعملاء في ${c.cities.map((x) => x.ar).join(' و')}.`,
        h1a: 'أطلق شركتك الناشئة وانمُ بها',
        h1b: `في ${c.inAr}.`,
      }
}

export function startupCountryMetadata(locale: Locale, slug: string): Metadata {
  const c = getStartupCountry(slug)
  if (!c) return {}
  const copy = countryCopy(c, locale)
  return buildMetadata({
    title: copy.title,
    description: copy.description,
    path: `${prefix(locale)}/startups/${c.slug}`,
    alternatePath: `${locale === 'ar' ? '' : '/ar'}/startups/${c.slug}`,
    locale,
    keywords: startupServices.map((s) => s[locale].keywords(c)[0]),
  })
}

function LocalFactors({ c, locale, factors }: { c: StartupCountry; locale: Locale; factors: (keyof typeof localFactorLabels)[] }) {
  return (
    <dl className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
      {factors.map((f) => (
        <div key={f} className="rounded-xl border border-border-light bg-white p-6 dark:border-border-dark dark:bg-void">
          <dt className="font-display text-[15px] font-semibold text-void dark:text-white">{localFactorLabels[f][locale]}</dt>
          <dd className="mt-2 text-[15px] leading-relaxed text-void/70 dark:text-white/70">{c[f][locale]}</dd>
        </div>
      ))}
    </dl>
  )
}

export function StartupCountryPage({ locale, slug }: { locale: Locale; slug: string }) {
  const c = getStartupCountry(slug)
  if (!c) return null
  const p = prefix(locale)
  const copy = countryCopy(c, locale)
  const path = `/startups/${c.slug}`
  const faqs = startupServices.map((s) => s[locale].faqs(c)[0])
  const jsonLd = pageGraph(
    serviceNode({
      locale,
      pagePath: path,
      name: copy.title,
      description: copy.description,
      serviceType: locale === 'en' ? 'Digital agency services for startups' : 'خدمات رقمية للشركات الناشئة',
      areaServed: { name: locale === 'en' ? c.name : c.nameAr, type: 'Country' },
      audience: locale === 'en' ? 'Startups' : 'الشركات الناشئة',
    }),
    breadcrumbNode(locale, path, [
      [pick(t.startups, locale), '/startups'],
      [locale === 'en' ? c.name : c.nameAr, path],
    ]),
    faqNode(locale, path, faqs),
  )

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(jsonLd) }} />
      <PageHero
        eyebrow={`${pick(t.startups, locale)} · ${locale === 'en' ? c.name : c.nameAr}`}
        title={
          <>
            {copy.h1a} <span className="text-teal">{copy.h1b}</span>
          </>
        }
        description={c.ecosystem[locale]}
      >
        <HeroButtons locale={locale} />
      </PageHero>

      <Section tone="void" className="pt-0">
        <SectionHeading
          eyebrow={pick(t.servicesEyebrow, locale)}
          title={locale === 'en' ? `Services for startups in ${c.inEn}` : `خدماتنا للشركات الناشئة في ${c.inAr}`}
        />
        <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {startupServices.map((s) => (
            <li key={s.slug}>
              <LinkCard href={`${p}/startups/${c.slug}/${s.slug}`} title={s[locale].title(c)} body={s[locale].metaDescription(c)} locale={locale} />
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="surface">
        <SectionHeading
          eyebrow={pick(t.localEyebrow, locale)}
          title={t.localTitle(c, locale)}
          description={`${pick(t.cities, locale)}: ${c.cities.map((x) => x[locale]).join(locale === 'en' ? ', ' : '، ')}`}
        />
        <LocalFactors c={c} locale={locale} factors={['language', 'payments', 'dataLaw', 'channels', 'sectors']} />
      </Section>

      <Section tone="void">
        <SectionHeading eyebrow={pick(t.faqEyebrow, locale)} title={locale === 'en' ? `Common questions from founders in ${c.inEn}` : `أسئلة شائعة من المؤسسين في ${c.inAr}`} />
        <div className="mt-8">
          <Faq items={faqs} />
        </div>
      </Section>

      <GuideLinks slugs={startupArticlesByService.hub} locale={locale} />

      <Section tone="surface">
        <SectionHeading eyebrow={pick(t.moreEyebrow, locale)} title={pick(t.allCountries, locale)} />
        <ul className="mt-8 flex flex-wrap gap-3">
          {startupCountries
            .filter((x) => x.slug !== c.slug)
            .map((x) => (
              <li key={x.slug}>
                <Link
                  href={`${p}/startups/${x.slug}`}
                  className="inline-block rounded-full border border-border-light px-4 py-2 text-[14px] text-void/75 hover:border-teal hover:text-teal dark:border-border-dark dark:text-white/70"
                >
                  {locale === 'en' ? x.name : x.nameAr}
                </Link>
              </li>
            ))}
        </ul>
      </Section>

      <CtaBanner
        heading={locale === 'en' ? `Building a startup in ${c.inEn}?` : `هل تبني شركة ناشئة في ${c.inAr}؟`}
        body={
          locale === 'en'
            ? 'Share your idea, stage and timeline. We will reply with a practical plan and a clear estimate.'
            : 'شاركنا فكرتك ومرحلتك وجدولك الزمني، وسنرد بخطة عملية وتقدير واضح.'
        }
        ctaHref={`${p}/free-audit`}
        ctaLabel={pick(t.requestAudit, locale)}
        secondaryHref={`${p}/startups`}
        secondaryLabel={pick(t.allCountries, locale)}
      />
    </>
  )
}

/* -------------------------------------------------------------------------- */
/* Service: /startups/[country]/[service]                                      */
/* -------------------------------------------------------------------------- */

export function startupServiceParams() {
  return startupCountries.flatMap((c) => startupServices.map((s) => ({ country: c.slug, service: s.slug })))
}

function resolve(countrySlug: string, serviceSlug: string): { c: StartupCountry; s: StartupService } | null {
  const c = getStartupCountry(countrySlug)
  const s = getStartupService(serviceSlug)
  return c && s ? { c, s } : null
}

export function startupServiceMetadata(locale: Locale, countrySlug: string, serviceSlug: string): Metadata {
  const found = resolve(countrySlug, serviceSlug)
  if (!found) return {}
  const { c, s } = found
  const copy = s[locale]
  return buildMetadata({
    title: copy.title(c),
    description: copy.metaDescription(c),
    path: `${prefix(locale)}/startups/${c.slug}/${s.slug}`,
    alternatePath: `${locale === 'ar' ? '' : '/ar'}/startups/${c.slug}/${s.slug}`,
    locale,
    keywords: copy.keywords(c),
  })
}

export function StartupServicePage({ locale, country, service }: { locale: Locale; country: string; service: string }) {
  const found = resolve(country, service)
  if (!found) return null
  const { c, s } = found
  const copy = s[locale]
  const p = prefix(locale)
  const path = `/startups/${c.slug}/${s.slug}`
  const faqs = copy.faqs(c)
  const countryName = locale === 'en' ? c.name : c.nameAr

  const jsonLd = pageGraph(
    serviceNode({
      locale,
      pagePath: path,
      name: copy.title(c),
      description: copy.metaDescription(c),
      serviceType: copy.label,
      areaServed: { name: countryName, type: 'Country' },
      audience: locale === 'en' ? 'Startups' : 'الشركات الناشئة',
    }),
    breadcrumbNode(locale, path, [
      [pick(t.startups, locale), '/startups'],
      [countryName, `/startups/${c.slug}`],
      [copy.label, path],
    ]),
    faqNode(locale, path, faqs),
  )

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(jsonLd) }} />
      <PageHero eyebrow={`${pick(t.startups, locale)} · ${countryName}`} title={copy.title(c)} description={copy.intro(c)}>
        <HeroButtons locale={locale} />
      </PageHero>

      <Section tone="void" className="pt-0">
        <SectionHeading eyebrow={pick(t.deliverablesEyebrow, locale)} title={copy.label} />
        <ul className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
          {copy.deliverables.map((d) => (
            <li key={d.title} className="rounded-xl border border-border-light bg-white p-6 dark:border-border-dark dark:bg-surface">
              <p className="flex items-center gap-2 font-display text-[16px] font-semibold text-void dark:text-white">
                <Check size={16} className="text-teal" /> {d.title}
              </p>
              <p className="mt-2 text-[15px] leading-relaxed text-void/70 dark:text-white/70">{d.body}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="surface">
        <SectionHeading
          eyebrow={pick(t.localEyebrow, locale)}
          title={t.localTitle(c, locale)}
          description={c.ecosystem[locale]}
        />
        <LocalFactors c={c} locale={locale} factors={copy.localFactors} />
      </Section>

      <Section tone="void">
        <SectionHeading eyebrow={pick(t.processEyebrow, locale)} title={pick(t.processTitle, locale)} />
        <ol className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {copy.process.map((step, i) => (
            <li key={step.title} className="rounded-xl border border-border-light p-6 dark:border-border-dark">
              <span className="font-display text-[28px] font-extrabold text-teal/60">{String(i + 1).padStart(2, '0')}</span>
              <p className="mt-2 font-display text-[16px] font-semibold text-void dark:text-white">{step.title}</p>
              <p className="mt-2 text-[14px] leading-relaxed text-void/70 dark:text-white/70">{step.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="surface">
        <SectionHeading eyebrow={pick(t.faqEyebrow, locale)} title={copy.title(c)} />
        <div className="mt-8">
          <Faq items={faqs} />
        </div>
      </Section>

      <GuideLinks slugs={startupArticlesByService[s.slug]} locale={locale} />

      <Section tone="surface">
        <SectionHeading eyebrow={pick(t.moreEyebrow, locale)} title={t.sameCountry(c, locale)} />
        <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {startupServices
            .filter((x) => x.slug !== s.slug)
            .map((x) => (
              <li key={x.slug}>
                <LinkCard href={`${p}/startups/${c.slug}/${x.slug}`} title={x[locale].title(c)} locale={locale} />
              </li>
            ))}
        </ul>

        <h3 className="mt-12 font-display text-[13px] font-semibold uppercase tracking-[1.5px] text-teal">{pick(t.relatedServices, locale)}</h3>
        <ul className="mt-4 flex flex-wrap gap-3">
          {copy.serviceLinks.map((link) => (
            <li key={link.slug}>
              <Link
                href={`${p}/services/${link.slug}`}
                className="inline-block rounded-full border border-border-light px-4 py-2 text-[14px] text-void/75 hover:border-teal hover:text-teal dark:border-border-dark dark:text-white/70"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <h3 className="mt-12 font-display text-[13px] font-semibold uppercase tracking-[1.5px] text-teal">{pick(t.otherCountries, locale)}</h3>
        <ul className="mt-4 flex flex-wrap gap-3">
          {startupCountries
            .filter((x) => x.slug !== c.slug)
            .map((x) => (
              <li key={x.slug}>
                <Link
                  href={`${p}/startups/${x.slug}/${s.slug}`}
                  className="inline-block rounded-full border border-border-light px-4 py-2 text-[14px] text-void/75 hover:border-teal hover:text-teal dark:border-border-dark dark:text-white/70"
                >
                  {locale === 'en' ? x.name : x.nameAr}
                </Link>
              </li>
            ))}
        </ul>
      </Section>

      <CtaBanner
        heading={locale === 'en' ? `Ready to start in ${c.inEn}?` : `هل أنت جاهز للبدء في ${c.inAr}؟`}
        body={
          locale === 'en'
            ? 'Tell us what you are building. We will review it and reply with a practical scope, timeline and estimate.'
            : 'أخبرنا بما تبنيه، وسنراجعه ونرد عليك بنطاق عمل وجدول زمني وتقدير عملي.'
        }
        ctaHref={`${p}/free-audit`}
        ctaLabel={pick(t.requestAudit, locale)}
        secondaryHref={`${p}/startups/${c.slug}`}
        secondaryLabel={locale === 'en' ? `Startups in ${c.inEn}` : `الشركات الناشئة في ${c.inAr}`}
      />
    </>
  )
}
