import Link from 'next/link'
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import type { Product } from '@/content/products/products'
import { BrowserFrame, PhoneFrame } from '@/components/work/BrowserFrame'
import { displayHost, sitePreviewUrl, workCoverUrl } from '@/lib/site-preview'

type Props = { product: Product; locale: 'en' | 'ar' }

const LABELS = {
  en: {
    products: 'Our products',
    productsHref: '/products',
    preview: 'Product preview',
    previewNote: 'Live homepage preview. Open the product to try it.',
    try: (name: string) => `Try ${name}`,
    features: 'Features',
    tech: 'Built with',
    details: 'Product details',
    category: 'Category',
    website: 'Website',
    launch: 'Launch',
    homepageAlt: (name: string) => `${name} homepage on desktop`,
    mobileAlt: (name: string) => `${name} homepage on mobile`,
  },
  ar: {
    products: 'منتجاتنا',
    productsHref: '/ar/products',
    preview: 'معاينة المنتج',
    previewNote: 'معاينة حية للصفحة الرئيسية. افتح المنتج لتجربته.',
    try: (name: string) => `جرّب ${name}`,
    features: 'المزايا',
    tech: 'التقنيات المستخدمة',
    details: 'تفاصيل المنتج',
    category: 'الفئة',
    website: 'الموقع',
    launch: 'الإطلاق',
    homepageAlt: (name: string) => `الصفحة الرئيسية لـ ${name} على الكمبيوتر`,
    mobileAlt: (name: string) => `الصفحة الرئيسية لـ ${name} على الجوال`,
  },
}

export function ProductDetail({ product: p, locale }: Props) {
  const isAr = locale === 'ar'
  const l = LABELS[locale]
  const copy = isAr ? p.ar : p
  const Back = isAr ? ArrowRight : ArrowLeft
  const host = p.website ? displayHost(p.website) : undefined
  const desktopSrc = workCoverUrl(p, 'desktop')
  const mobileSrc = !p.cover && p.website ? sitePreviewUrl(p.website, 'mobile') : undefined

  const tryButton = (className: string) =>
    p.website ? (
      <a className={className} href={p.website} target="_blank" rel="noopener">
        {l.try(p.name)}
        <ArrowUpRight size={16} aria-hidden />
      </a>
    ) : null

  return (
    <article className="work-detail">
      <header className="work-hero">
        <div className="container-content">
          <nav aria-label="Breadcrumb" className="work-breadcrumb">
            <Link href={l.productsHref}>
              <Back size={15} aria-hidden />
              {l.products}
            </Link>
            <span aria-hidden>/</span>
            <span aria-current="page">{p.name}</span>
          </nav>

          <div className="work-hero-grid">
            <div>
              <p className="home-eyebrow">{copy.category}</p>
              <h1 className="work-hero-title">{p.name}</h1>
              <p className="work-hero-summary">{copy.summary}</p>
              <div className="work-hero-actions">{tryButton('home-button home-button-primary')}</div>
            </div>

            <dl className="work-facts">
              <div>
                <dt>{l.category}</dt>
                <dd>{copy.category}</dd>
              </div>
              {host ? (
                <div>
                  <dt>{l.website}</dt>
                  <dd>
                    <a href={p.website} target="_blank" rel="noopener" dir="ltr">
                      {host}
                    </a>
                  </dd>
                </div>
              ) : null}
              {copy.launch ? (
                <div>
                  <dt>{l.launch}</dt>
                  <dd>{copy.launch}</dd>
                </div>
              ) : null}
            </dl>
          </div>
        </div>
      </header>

      {desktopSrc ? (
        <section className="work-showcase" aria-label={l.preview}>
          <div className="container-content">
            <div className="work-showcase-stage">
              <BrowserFrame
                src={desktopSrc}
                alt={l.homepageAlt(p.name)}
                host={host}
                aspect="4 / 3"
                sizes="(min-width: 1100px) 900px, 100vw"
                fallback={p.name}
                priority
                className="work-showcase-desktop"
              />
              {mobileSrc ? <PhoneFrame src={mobileSrc} alt={l.mobileAlt(p.name)} className="work-showcase-phone" /> : null}
            </div>
            {p.website ? <p className="work-showcase-note">{l.previewNote}</p> : null}
          </div>
        </section>
      ) : null}

      <section className="work-body">
        <div className="container-content work-body-grid">
          <div className="work-content">
            {copy.features.length > 0 ? (
              <section>
                <h2 className="work-section-title">{l.features}</h2>
                <ul className="work-checks">
                  {copy.features.map((f) => (
                    <li key={f}>
                      <Check size={18} aria-hidden />
                      <p>{f}</p>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}
          </div>

          <aside className="work-aside">
            <div className="work-aside-card">
              <h2>{l.details}</h2>
              <dl>
                <dt>{l.category}</dt>
                <dd>{copy.category}</dd>
                {copy.tags.length > 0 ? (
                  <>
                    <dt>{isAr ? 'الوسوم' : 'Tags'}</dt>
                    <dd>
                      <ul className="work-tags work-tags-strong">
                        {copy.tags.map((t) => (
                          <li key={t}>{t}</li>
                        ))}
                      </ul>
                    </dd>
                  </>
                ) : null}
                {p.tech.length > 0 ? (
                  <>
                    <dt>{l.tech}</dt>
                    <dd>
                      <ul className="work-tags">
                        {p.tech.map((t) => (
                          <li key={t} dir="ltr">{t}</li>
                        ))}
                      </ul>
                    </dd>
                  </>
                ) : null}
              </dl>
              {tryButton('home-button home-button-primary work-aside-button')}
            </div>
          </aside>
        </div>
      </section>
    </article>
  )
}
