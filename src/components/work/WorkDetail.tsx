import Link from 'next/link'
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import { BrowserFrame, PhoneFrame } from './BrowserFrame'

export type WorkNavItem = { href: string; client: string; title: string; cover?: string; host?: string }

export type WorkDetailData = {
  client: string
  title: string
  summary: string
  industry: string
  services: string[]
  tags: string[]
  completed: string
  website?: string
  host?: string
  desktopSrc?: string
  mobileSrc?: string
  outcome?: string
  challenge: string
  approach: string[]
  solution: string[]
  results: { value: string; label: string }[]
  testimonial?: { quote: string; author: string; role: string }
  prev?: WorkNavItem
  next?: WorkNavItem
}

export type WorkDetailLabels = {
  work: string
  workHref: string
  visit: string
  discuss: string
  discussHref: string
  preview: string
  previewNote: string
  overview: string
  approach: string
  delivered: string
  details: string
  client: string
  industry: string
  services: string
  completed: string
  website: string
  tags: string
  outcomes: string
  prev: string
  next: string
  homepageAlt: (client: string) => string
  mobileAlt: (client: string) => string
}

type Props = { data: WorkDetailData; labels: WorkDetailLabels; locale: 'en' | 'ar' }

export function WorkDetail({ data, labels, locale }: Props) {
  const isAr = locale === 'ar'
  const Back = isAr ? ArrowRight : ArrowLeft
  const Forward = isAr ? ArrowLeft : ArrowRight

  return (
    <article className="work-detail">
      <header className="work-hero">
        <div className="container-content">
          <nav aria-label="Breadcrumb" className="work-breadcrumb">
            <Link href={labels.workHref}>
              <Back size={15} aria-hidden />
              {labels.work}
            </Link>
            <span aria-hidden>/</span>
            <span aria-current="page">{data.client}</span>
          </nav>

          <div className="work-hero-grid">
            <div>
              <p className="home-eyebrow">{data.industry}</p>
              <h1 className="work-hero-title">{data.title}</h1>
              <p className="work-hero-summary">{data.summary}</p>
              <div className="work-hero-actions">
                {data.website ? (
                  <a className="home-button home-button-primary" href={data.website} target="_blank" rel="noopener">
                    {labels.visit}
                    <ArrowUpRight size={16} aria-hidden />
                  </a>
                ) : null}
                <Link className="home-button home-button-secondary" href={labels.discussHref}>
                  {labels.discuss}
                </Link>
              </div>
            </div>

            <dl className="work-facts">
              <div>
                <dt>{labels.client}</dt>
                <dd>{data.client}</dd>
              </div>
              <div>
                <dt>{labels.services}</dt>
                <dd>{data.services.join(isAr ? '، ' : ', ')}</dd>
              </div>
              <div>
                <dt>{labels.completed}</dt>
                <dd>{data.completed}</dd>
              </div>
              {data.host ? (
                <div>
                  <dt>{labels.website}</dt>
                  <dd>
                    <a href={data.website} target="_blank" rel="noopener" dir="ltr">
                      {data.host}
                    </a>
                  </dd>
                </div>
              ) : null}
            </dl>
          </div>
        </div>
      </header>

      {data.desktopSrc ? (
      <section className="work-showcase" aria-label={labels.preview}>
        <div className="container-content">
          <div className="work-showcase-stage">
            <BrowserFrame
              src={data.desktopSrc}
              alt={labels.homepageAlt(data.client)}
              host={data.host}
              aspect="4 / 3"
              sizes="(min-width: 1100px) 900px, 100vw"
              fallback={data.client}
              priority
              className="work-showcase-desktop"
            />
            {data.mobileSrc ? (
              <PhoneFrame src={data.mobileSrc} alt={labels.mobileAlt(data.client)} className="work-showcase-phone" />
            ) : null}
          </div>
          {data.website ? <p className="work-showcase-note">{labels.previewNote}</p> : null}
        </div>
      </section>
      ) : null}

      <section className="work-body">
        <div className="container-content work-body-grid">
          <div className="work-content">
            <section>
              <h2 className="work-section-title">{labels.overview}</h2>
              <p className="work-lead">{data.challenge}</p>
            </section>

            {data.approach.length > 0 ? (
              <section>
                <h2 className="work-section-title">{labels.approach}</h2>
                <ol className="work-steps">
                  {data.approach.map((a, i) => (
                    <li key={a}>
                      <span className="work-step-num" aria-hidden>
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <p>{a}</p>
                    </li>
                  ))}
                </ol>
              </section>
            ) : null}

            {data.solution.length > 0 ? (
              <section>
                <h2 className="work-section-title">{labels.delivered}</h2>
                <ul className="work-checks">
                  {data.solution.map((s) => (
                    <li key={s}>
                      <Check size={18} aria-hidden />
                      <p>{s}</p>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            {data.results.length > 0 ? (
              <section>
                <h2 className="work-section-title">{labels.outcomes}</h2>
                <ul className="work-results">
                  {data.results.map((r) => (
                    <li key={r.label}>
                      <strong>{r.value}</strong>
                      <span>{r.label}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            {data.testimonial ? (
              <figure className="work-quote">
                <blockquote>&ldquo;{data.testimonial.quote}&rdquo;</blockquote>
                <figcaption>
                  <strong>{data.testimonial.author}</strong> · {data.testimonial.role}
                </figcaption>
              </figure>
            ) : null}
          </div>

          <aside className="work-aside">
            <div className="work-aside-card">
              <h2>{labels.details}</h2>
              <dl>
                <dt>{labels.industry}</dt>
                <dd>{data.industry}</dd>
                <dt>{labels.services}</dt>
                <dd>
                  <ul className="work-tags work-tags-strong">
                    {data.services.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </dd>
                {data.outcome ? (
                  <>
                    <dt>{labels.outcomes}</dt>
                    <dd>{data.outcome}</dd>
                  </>
                ) : null}
                {data.tags.length > 0 ? (
                  <>
                    <dt>{labels.tags}</dt>
                    <dd>
                      <ul className="work-tags">
                        {data.tags.map((t) => (
                          <li key={t}>{t}</li>
                        ))}
                      </ul>
                    </dd>
                  </>
                ) : null}
              </dl>
              {data.website ? (
                <a className="home-button home-button-primary work-aside-button" href={data.website} target="_blank" rel="noopener">
                  {labels.visit}
                  <ArrowUpRight size={16} aria-hidden />
                </a>
              ) : null}
            </div>
          </aside>
        </div>
      </section>

      {data.prev || data.next ? (
        <nav className="work-pager" aria-label={labels.work}>
          <div className="container-content work-pager-grid">
            {[
              data.prev ? { item: data.prev, label: labels.prev, Icon: Back, dir: 'prev' } : null,
              data.next ? { item: data.next, label: labels.next, Icon: Forward, dir: 'next' } : null,
            ].map((entry) =>
              entry ? (
                <Link key={entry.dir} href={entry.item.href} className={`work-pager-link is-${entry.dir}`}>
                  <span className="work-pager-label">
                    {entry.dir === 'prev' ? <entry.Icon size={15} aria-hidden /> : null}
                    {entry.label}
                    {entry.dir === 'next' ? <entry.Icon size={15} aria-hidden /> : null}
                  </span>
                  <span className="work-pager-client">{entry.item.client}</span>
                  <span className="work-pager-title">{entry.item.title}</span>
                </Link>
              ) : (
                <span key="empty" />
              ),
            )}
          </div>
        </nav>
      ) : null}
    </article>
  )
}
