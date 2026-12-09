import { ArrowLeft, ArrowRight } from 'lucide-react'
import type { Product } from '@/content/products/products'
import { BrowserFrame } from '@/components/work/BrowserFrame'
import { displayHost, workCoverUrl } from '@/lib/site-preview'

type Props = {
  products: Product[]
  locale: 'en' | 'ar'
}

export function ProductGrid({ products, locale }: Props) {
  const Arrow = locale === 'ar' ? ArrowLeft : ArrowRight
  const visitLabel = locale === 'ar' ? 'زيارة المنتج' : 'Visit product'
  const tagsLabel = locale === 'ar' ? 'الوسوم' : 'Tags'

  return (
    <ul className="work-grid">
      {products.map((p) => {
        const copy = locale === 'ar' ? p.ar : p
        const body = (
          <>
            <BrowserFrame
              src={workCoverUrl(p)}
              alt={locale === 'ar' ? `واجهة ${p.name}` : `${p.name} homepage`}
              host={p.website ? displayHost(p.website) : undefined}
              fallback={p.name}
              sizes="(min-width: 1100px) 33vw, (min-width: 700px) 50vw, 100vw"
            />
            <div className="work-card-body">
              <p className="work-card-meta">{copy.category}</p>
              <h2 className="work-card-client">{p.name}</h2>
              <p className="work-card-title">{copy.tagline}</p>
              {copy.tags.length > 0 ? (
                <ul className="work-tags" aria-label={tagsLabel}>
                  {copy.tags.slice(0, 3).map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              ) : null}
              {p.website ? (
                <span className="work-card-link">
                  {visitLabel}
                  <Arrow size={16} aria-hidden />
                </span>
              ) : null}
            </div>
          </>
        )

        return (
          <li key={p.slug}>
            {p.website ? (
              <a href={p.website} target="_blank" rel="noopener" className="work-card">
                {body}
              </a>
            ) : (
              <div className="work-card">{body}</div>
            )}
          </li>
        )
      })}
    </ul>
  )
}
