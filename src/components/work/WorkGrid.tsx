'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { BrowserFrame } from './BrowserFrame'

export type WorkCardItem = {
  slug: string
  href: string
  client: string
  title: string
  summary?: string
  meta: string
  services: { key: string; label: string }[]
  tags: string[]
  cover?: string
  host?: string
}

type Props = {
  items: WorkCardItem[]
  locale: 'en' | 'ar'
  labels: { all: string; view: string; filter: string; tags: string; count: { one: string; other: string } }
}

export function WorkGrid({ items, locale, labels }: Props) {
  const [active, setActive] = useState<string>('all')
  const Arrow = locale === 'ar' ? ArrowLeft : ArrowRight

  const filters = useMemo(() => {
    const seen = new Map<string, string>()
    items.forEach((i) => i.services.forEach((s) => seen.set(s.key, s.label)))
    return Array.from(seen, ([key, label]) => ({ key, label }))
  }, [items])

  const visible = active === 'all' ? items : items.filter((i) => i.services.some((s) => s.key === active))

  return (
    <>
      {filters.length > 1 ? (
        <div className="work-toolbar">
          <div className="blog-category-filter" role="group" aria-label={labels.filter}>
            {[{ key: 'all', label: labels.all }, ...filters].map((f) => (
              <button
                key={f.key}
                type="button"
                onClick={() => setActive(f.key)}
                aria-pressed={active === f.key}
                className={active === f.key ? 'work-filter is-active' : 'work-filter'}
              >
                {f.label}
              </button>
            ))}
          </div>
          <p className="work-count" aria-live="polite">
            {(visible.length === 1 ? labels.count.one : labels.count.other).replace('{n}', String(visible.length))}
          </p>
        </div>
      ) : null}

      <ul className="work-grid">
        {visible.map((item) => (
          <li key={item.slug}>
            <Link href={item.href} className="work-card">
              <BrowserFrame
                src={item.cover}
                alt={`${item.client} homepage`}
                host={item.host}
                fallback={item.client}
                sizes="(min-width: 1100px) 33vw, (min-width: 700px) 50vw, 100vw"
              />
              <div className="work-card-body">
                <p className="work-card-meta">{item.meta}</p>
                <h2 className="work-card-client">{item.client}</h2>
                <p className="work-card-title">{item.title}</p>
                {item.tags.length > 0 ? (
                  <ul className="work-tags" aria-label={labels.tags}>
                    {item.tags.slice(0, 3).map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                ) : null}
                <span className="work-card-link">
                  {labels.view}
                  <Arrow size={16} aria-hidden />
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </>
  )
}
