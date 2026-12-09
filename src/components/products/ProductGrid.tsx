import Link from 'next/link'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import type { Product } from '@/content/products/products'
import { BrowserFrame } from '@/components/work/BrowserFrame'
import { displayHost, workCoverUrl } from '@/lib/site-preview'

type Props = {
  products: Product[]
  locale: 'en' | 'ar'
}

export function ProductGrid({ products, locale }: Props) {
  const isAr = locale === 'ar'
  const Arrow = isAr ? ArrowLeft : ArrowRight

  return (
    <ul className="work-grid">
      {products.map((p) => {
        const copy = isAr ? p.ar : p
        return (
          <li key={p.slug}>
            <Link href={`${isAr ? '/ar' : ''}/products/${p.slug}`} className="work-card">
              <BrowserFrame
                src={workCoverUrl(p)}
                alt={isAr ? `واجهة ${p.name}` : `${p.name} homepage`}
                host={p.website ? displayHost(p.website) : undefined}
                fallback={p.name}
                sizes="(min-width: 1100px) 33vw, (min-width: 700px) 50vw, 100vw"
              />
              <div className="work-card-body">
                <p className="work-card-meta">{copy.category}</p>
                <h2 className="work-card-client">{p.name}</h2>
                <p className="work-card-title">{copy.tagline}</p>
                {copy.tags.length > 0 ? (
                  <ul className="work-tags" aria-label={isAr ? 'الوسوم' : 'Tags'}>
                    {copy.tags.slice(0, 3).map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                ) : null}
                <span className="work-card-link">
                  {isAr ? 'عرض المنتج' : 'View product'}
                  <Arrow size={16} aria-hidden />
                </span>
              </div>
            </Link>
          </li>
        )
      })}
    </ul>
  )
}
