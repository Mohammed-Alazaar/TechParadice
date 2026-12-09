'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { ImageUpload } from '@/components/admin/ImageUpload'

interface PortfolioFormProps {
  initialData?: {
    slug: string
    client: string
    title: string
    industry: string
    services: string[]
    timeline: string
    year: string
    outcome: string
    cover?: string
    challenge: string
    approach: string[]
    solution: string[]
    results: { value: string; label: string }[]
    testimonial?: { quote: string; author: string; role: string }
    published: boolean
    titleAr?: string
    outcomeAr?: string
    challengeAr?: string
    approachAr?: string[]
    solutionAr?: string[]
    resultsAr?: { value: string; label: string }[]
    testimonialAr?: { quote: string; author: string; role: string }
    publishedAr?: boolean
    website?: string
    date?: string
    pinned?: number
    summary?: string
    tags?: string[]
    seoTitle?: string
    seoDescription?: string
    keywords?: string[]
    industryAr?: string
    summaryAr?: string
    tagsAr?: string[]
    seoTitleAr?: string
    seoDescriptionAr?: string
    keywordsAr?: string[]
  }
}

function slugify(str: string) {
  return str.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}

const REQUIRED: string[] = ['slug', 'client', 'title', 'industry', 'outcome', 'challenge']

const list = (v: string, sep: string | RegExp = ',') => v.split(sep).map((s) => s.trim()).filter(Boolean)

const emptyForm = {
  slug: '', client: '', title: '', industry: '', services: '',
  timeline: '', year: String(new Date().getFullYear()), outcome: '',
  cover: '', challenge: '', approach: '', solution: '',
  results: [{ value: '', label: '' }] as { value: string; label: string }[],
  testimonialQuote: '', testimonialAuthor: '', testimonialRole: '',
  published: true,
  titleAr: '', outcomeAr: '', challengeAr: '', approachAr: '', solutionAr: '',
  resultsAr: [{ value: '', label: '' }] as { value: string; label: string }[],
  testimonialArQuote: '', testimonialArAuthor: '', testimonialArRole: '',
  publishedAr: false,
  website: '', date: '', pinned: '', summary: '', tags: '',
  seoTitle: '', seoDescription: '', keywords: '',
  industryAr: '', summaryAr: '', tagsAr: '',
  seoTitleAr: '', seoDescriptionAr: '', keywordsAr: '',
}

export function PortfolioForm({ initialData }: PortfolioFormProps) {
  const router = useRouter()
  const isEdit = Boolean(initialData?.slug)
  const [tab, setTab] = useState<'en' | 'ar'>('en')

  const [form, setForm] = useState({
    ...emptyForm,
    slug: initialData?.slug ?? '',
    client: initialData?.client ?? '',
    title: initialData?.title ?? '',
    industry: initialData?.industry ?? '',
    services: initialData?.services?.join(', ') ?? '',
    timeline: initialData?.timeline ?? '',
    year: initialData?.year ?? String(new Date().getFullYear()),
    outcome: initialData?.outcome ?? '',
    cover: initialData?.cover ?? '',
    challenge: initialData?.challenge ?? '',
    approach: initialData?.approach?.join('\n') ?? '',
    solution: initialData?.solution?.join('\n') ?? '',
    results: initialData?.results ?? [{ value: '', label: '' }],
    testimonialQuote: initialData?.testimonial?.quote ?? '',
    testimonialAuthor: initialData?.testimonial?.author ?? '',
    testimonialRole: initialData?.testimonial?.role ?? '',
    published: initialData?.published ?? true,
    titleAr: initialData?.titleAr ?? '',
    outcomeAr: initialData?.outcomeAr ?? '',
    challengeAr: initialData?.challengeAr ?? '',
    approachAr: initialData?.approachAr?.join('\n') ?? '',
    solutionAr: initialData?.solutionAr?.join('\n') ?? '',
    resultsAr: initialData?.resultsAr ?? [{ value: '', label: '' }],
    testimonialArQuote: initialData?.testimonialAr?.quote ?? '',
    testimonialArAuthor: initialData?.testimonialAr?.author ?? '',
    testimonialArRole: initialData?.testimonialAr?.role ?? '',
    publishedAr: initialData?.publishedAr ?? false,
    website: initialData?.website ?? '',
    date: initialData?.date ?? '',
    pinned: initialData?.pinned ? String(initialData.pinned) : '',
    summary: initialData?.summary ?? '',
    tags: initialData?.tags?.join(', ') ?? '',
    seoTitle: initialData?.seoTitle ?? '',
    seoDescription: initialData?.seoDescription ?? '',
    keywords: initialData?.keywords?.join(', ') ?? '',
    industryAr: initialData?.industryAr ?? '',
    summaryAr: initialData?.summaryAr ?? '',
    tagsAr: initialData?.tagsAr?.join('، ') ?? '',
    seoTitleAr: initialData?.seoTitleAr ?? '',
    seoDescriptionAr: initialData?.seoDescriptionAr ?? '',
    keywordsAr: initialData?.keywordsAr?.join('، ') ?? '',
  })

  const [errors, setErrors] = useState<Record<string, string>>({})
  const [saving, setSaving] = useState(false)
  const [submitError, setSubmitError] = useState('')

  function set(key: string, value: unknown) {
    setErrors((e) => { const next = { ...e }; delete next[key]; return next })
    setForm((f) => {
      const next = { ...f, [key]: value }
      if (key === 'client' && !isEdit && (f.slug === '' || f.slug === slugify(f.client))) {
        next.slug = slugify(value as string)
      }
      return next
    })
  }

  function setResult(i: number, key: 'value' | 'label', val: string) {
    setForm((f) => {
      const results = [...f.results]
      results[i] = { ...results[i], [key]: val }
      return { ...f, results }
    })
  }

  function setResultAr(i: number, key: 'value' | 'label', val: string) {
    setForm((f) => {
      const resultsAr = [...f.resultsAr]
      resultsAr[i] = { ...resultsAr[i], [key]: val }
      return { ...f, resultsAr }
    })
  }

  function validate() {
    const next: Record<string, string> = {}
    for (const field of REQUIRED) {
      const val = (form as any)[field]
      if (typeof val === 'string' && !val.trim()) next[field] = 'This field is required'
    }
    setErrors(next)
    return Object.keys(next).length === 0
  }

  async function handleSave() {
    if (!validate()) return
    setSaving(true)
    setSubmitError('')

    const payload = {
      slug: form.slug, client: form.client, title: form.title,
      industry: form.industry,
      services: form.services.split(',').map((s) => s.trim()).filter(Boolean),
      timeline: form.timeline.trim() || 'Not publicly disclosed',
      year: form.date ? form.date.slice(0, 4) : form.year.trim() || 'Not publicly disclosed',
      outcome: form.outcome,
      website: form.website.trim(),
      date: form.date,
      pinned: form.pinned ? Number(form.pinned) : null,
      summary: form.summary.trim(),
      tags: list(form.tags),
      seoTitle: form.seoTitle.trim(),
      seoDescription: form.seoDescription.trim(),
      keywords: list(form.keywords),
      industryAr: form.industryAr.trim(),
      summaryAr: form.summaryAr.trim(),
      tagsAr: list(form.tagsAr, /[,،]/),
      seoTitleAr: form.seoTitleAr.trim(),
      seoDescriptionAr: form.seoDescriptionAr.trim(),
      keywordsAr: list(form.keywordsAr, /[,،]/),
      cover: form.cover,
      challenge: form.challenge,
      approach: form.approach.split('\n').map((s) => s.trim()).filter(Boolean),
      solution: form.solution.split('\n').map((s) => s.trim()).filter(Boolean),
      results: form.results.filter((r) => r.value && r.label),
      testimonial: form.testimonialQuote
        ? { quote: form.testimonialQuote, author: form.testimonialAuthor, role: form.testimonialRole }
        : null,
      published: form.published,
      titleAr: form.titleAr || undefined,
      outcomeAr: form.outcomeAr || undefined,
      challengeAr: form.challengeAr || undefined,
      approachAr: form.approachAr ? form.approachAr.split('\n').map((s) => s.trim()).filter(Boolean) : [],
      solutionAr: form.solutionAr ? form.solutionAr.split('\n').map((s) => s.trim()).filter(Boolean) : [],
      resultsAr: form.resultsAr.filter((r) => r.value && r.label),
      testimonialAr: form.testimonialArQuote
        ? { quote: form.testimonialArQuote, author: form.testimonialArAuthor, role: form.testimonialArRole }
        : null,
      publishedAr: form.publishedAr,
    }

    const url = isEdit ? `/api/admin/portfolio/${initialData!.slug}` : '/api/admin/portfolio'
    const method = isEdit ? 'PUT' : 'POST'

    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })

    if (res.ok) {
      router.push('/admin/portfolio')
      router.refresh()
    } else {
      const data = await res.json()
      setSubmitError(data.error ?? 'Failed to save')
      setSaving(false)
    }
  }

  async function handleDelete() {
    if (!confirm(`Delete "${form.client}" from the portfolio? It will be removed from the website in English and Arabic.`)) return
    await fetch(`/api/admin/portfolio/${initialData!.slug}`, { method: 'DELETE' })
    router.push('/admin/portfolio')
    router.refresh()
  }

  return (
    <div className="max-w-2xl space-y-5">
      <div className="flex gap-2 rounded-lg border border-white/10 bg-white/5 p-1 w-fit">
        <button
          type="button"
          onClick={() => setTab('en')}
          className={`rounded-md px-4 py-1.5 text-[13px] font-semibold transition-colors ${
            tab === 'en' ? 'bg-teal text-void' : 'text-white/60 hover:text-white'
          }`}
        >
          English
        </button>
        <button
          type="button"
          onClick={() => setTab('ar')}
          className={`rounded-md px-4 py-1.5 text-[13px] font-semibold transition-colors ${
            tab === 'ar' ? 'bg-teal text-void' : 'text-white/60 hover:text-white'
          }`}
        >
          العربية
        </button>
      </div>

      {tab === 'en' ? (
        <>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Client" error={errors.client}>
              <input value={form.client} onChange={(e) => set('client', e.target.value)} className={inp(errors.client)} />
            </Field>
            <Field label="Slug" error={errors.slug}>
              <input value={form.slug} onChange={(e) => set('slug', e.target.value)} className={inp(errors.slug)} />
            </Field>
          </div>
          <Field label="Title" error={errors.title}>
            <input value={form.title} onChange={(e) => set('title', e.target.value)} className={inp(errors.title)} />
          </Field>
          <Field label="Summary (shown on the project card and at the top of the page)">
            <textarea value={form.summary} onChange={(e) => set('summary', e.target.value)} rows={3} className={inp()} />
          </Field>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Website (live preview and Visit button)">
              <input value={form.website} onChange={(e) => set('website', e.target.value)} className={inp()} placeholder="https://example.com" dir="ltr" />
            </Field>
            <Field label="Completed date (optional, sets the order)">
              <input type="date" value={form.date} onChange={(e) => set('date', e.target.value)} className={inp()} />
            </Field>
            <Field label="Pin to top (1 = first, 2 = second; empty = not pinned)">
              <input type="number" min={1} value={form.pinned} onChange={(e) => set('pinned', e.target.value)} className={inp()} />
            </Field>
            <Field label="Tags (comma-separated)">
              <input value={form.tags} onChange={(e) => set('tags', e.target.value)} className={inp()} placeholder="WordPress, SEO" />
            </Field>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Industry" error={errors.industry}>
              <input value={form.industry} onChange={(e) => set('industry', e.target.value)} className={inp(errors.industry)} />
            </Field>
            <Field label="Outcome (e.g. +38% conversion)" error={errors.outcome}>
              <input value={form.outcome} onChange={(e) => set('outcome', e.target.value)} className={inp(errors.outcome)} />
            </Field>
            <Field label="Timeline (optional, e.g. 12 weeks)">
              <input value={form.timeline} onChange={(e) => set('timeline', e.target.value)} className={inp()} />
            </Field>
            <Field label="Year (used when no date is set)">
              <input value={form.year} onChange={(e) => set('year', e.target.value)} className={inp()} />
            </Field>
          </div>
          <Field label="Services (comma-separated)">
            <input value={form.services} onChange={(e) => set('services', e.target.value)} className={inp()} placeholder="Web Development, UI/UX Design" />
          </Field>
          <Field label="Challenge" error={errors.challenge}>
            <textarea value={form.challenge} onChange={(e) => set('challenge', e.target.value)} rows={4} className={inp(errors.challenge)} />
          </Field>
          <Field label="Approach (one item per line)">
            <textarea value={form.approach} onChange={(e) => set('approach', e.target.value)} rows={4} className={inp()} />
          </Field>
          <Field label="Solution (one item per line)">
            <textarea value={form.solution} onChange={(e) => set('solution', e.target.value)} rows={4} className={inp()} />
          </Field>
          <div>
            <label className="mb-2 block text-[13px] font-medium text-white/70">Results</label>
            <div className="space-y-2">
              {form.results.map((r, i) => (
                <div key={i} className="flex gap-3">
                  <input value={r.value} onChange={(e) => setResult(i, 'value', e.target.value)} placeholder="Value (e.g. +38%)" className={`${inp()} flex-1`} />
                  <input value={r.label} onChange={(e) => setResult(i, 'label', e.target.value)} placeholder="Label (e.g. conversion)" className={`${inp()} flex-1`} />
                </div>
              ))}
              <button type="button" onClick={() => set('results', [...form.results, { value: '', label: '' }])} className="text-[12px] text-teal hover:underline">
                + Add result
              </button>
            </div>
          </div>
          <div className="rounded-lg border border-white/10 p-4">
            <p className="mb-3 text-[13px] font-medium text-white/70">Testimonial (optional)</p>
            <div className="space-y-3">
              <textarea value={form.testimonialQuote} onChange={(e) => set('testimonialQuote', e.target.value)} rows={3} placeholder="Quote" className={inp()} />
              <div className="grid grid-cols-2 gap-3">
                <input value={form.testimonialAuthor} onChange={(e) => set('testimonialAuthor', e.target.value)} placeholder="Author name" className={inp()} />
                <input value={form.testimonialRole} onChange={(e) => set('testimonialRole', e.target.value)} placeholder="Role" className={inp()} />
              </div>
            </div>
          </div>
          <SeoFields
            title={form.seoTitle} description={form.seoDescription} keywords={form.keywords}
            onChange={(k, v) => set(k === 'title' ? 'seoTitle' : k === 'description' ? 'seoDescription' : 'keywords', v)}
          />
          <ImageUpload value={form.cover} onChange={(url) => set('cover', url)} label="Cover image (optional; without one, a live screenshot of the website is used)" />
          <label className="flex items-center gap-2 text-[13px] text-white/70">
            <input type="checkbox" checked={form.published} onChange={(e) => set('published', e.target.checked)} className="accent-teal" />
            Published (English)
          </label>
        </>
      ) : (
        <>
          <div className="rounded-lg border border-amber-500/20 bg-amber-500/5 px-3 py-2 text-[12px] text-amber-400">
            Arabic content is served at <code dir="ltr">/ar/work/{form.slug || '[slug]'}</code>. Client name, website, date, services and cover image are shared with English.
          </div>

          <Field label="العنوان (Title in Arabic)">
            <input dir="rtl" value={form.titleAr} onChange={(e) => set('titleAr', e.target.value)} className={`${inp()} text-right`} placeholder="عنوان دراسة الحالة..." />
          </Field>
          <Field label="الملخص (Summary in Arabic)">
            <textarea dir="rtl" value={form.summaryAr} onChange={(e) => set('summaryAr', e.target.value)} rows={3} className={`${inp()} text-right`} />
          </Field>
          <div className="grid grid-cols-2 gap-4">
            <Field label="القطاع (Industry in Arabic)">
              <input dir="rtl" value={form.industryAr} onChange={(e) => set('industryAr', e.target.value)} className={`${inp()} text-right`} />
            </Field>
            <Field label="الوسوم (Tags in Arabic, comma-separated)">
              <input dir="rtl" value={form.tagsAr} onChange={(e) => set('tagsAr', e.target.value)} className={`${inp()} text-right`} />
            </Field>
          </div>
          <Field label="النتيجة (Outcome in Arabic)">
            <input dir="rtl" value={form.outcomeAr} onChange={(e) => set('outcomeAr', e.target.value)} className={`${inp()} text-right`} placeholder="+38% تحويل" />
          </Field>
          <Field label="التحدي (Challenge in Arabic)">
            <textarea dir="rtl" value={form.challengeAr} onChange={(e) => set('challengeAr', e.target.value)} rows={4} className={`${inp()} text-right`} placeholder="صف التحدي بالعربية..." />
          </Field>
          <Field label="النهج (Approach in Arabic — one item per line)">
            <textarea dir="rtl" value={form.approachAr} onChange={(e) => set('approachAr', e.target.value)} rows={4} className={`${inp()} text-right`} placeholder="بند واحد في كل سطر..." />
          </Field>
          <Field label="الحل (Solution in Arabic — one item per line)">
            <textarea dir="rtl" value={form.solutionAr} onChange={(e) => set('solutionAr', e.target.value)} rows={4} className={`${inp()} text-right`} placeholder="بند واحد في كل سطر..." />
          </Field>
          <div>
            <label className="mb-2 block text-[13px] font-medium text-white/70">النتائج (Results in Arabic)</label>
            <div className="space-y-2">
              {form.resultsAr.map((r, i) => (
                <div key={i} className="flex gap-3">
                  <input dir="rtl" value={r.value} onChange={(e) => setResultAr(i, 'value', e.target.value)} placeholder="+38%" className={`${inp()} flex-1 text-right`} />
                  <input dir="rtl" value={r.label} onChange={(e) => setResultAr(i, 'label', e.target.value)} placeholder="تحويل" className={`${inp()} flex-1 text-right`} />
                </div>
              ))}
              <button type="button" onClick={() => set('resultsAr', [...form.resultsAr, { value: '', label: '' }])} className="text-[12px] text-teal hover:underline">
                + إضافة نتيجة
              </button>
            </div>
          </div>
          <div className="rounded-lg border border-white/10 p-4">
            <p className="mb-3 text-[13px] font-medium text-white/70">شهادة بالعربية (Testimonial — optional)</p>
            <div className="space-y-3">
              <textarea dir="rtl" value={form.testimonialArQuote} onChange={(e) => set('testimonialArQuote', e.target.value)} rows={3} placeholder="الاقتباس بالعربية..." className={`${inp()} text-right`} />
              <div className="grid grid-cols-2 gap-3">
                <input dir="rtl" value={form.testimonialArAuthor} onChange={(e) => set('testimonialArAuthor', e.target.value)} placeholder="اسم الكاتب" className={`${inp()} text-right`} />
                <input dir="rtl" value={form.testimonialArRole} onChange={(e) => set('testimonialArRole', e.target.value)} placeholder="الدور" className={`${inp()} text-right`} />
              </div>
            </div>
          </div>
          <SeoFields
            rtl
            title={form.seoTitleAr} description={form.seoDescriptionAr} keywords={form.keywordsAr}
            onChange={(k, v) => set(k === 'title' ? 'seoTitleAr' : k === 'description' ? 'seoDescriptionAr' : 'keywordsAr', v)}
          />
          <p className="text-[12px] text-white/40">
            The Arabic page goes live only when it is published and has a title, outcome, challenge, and at least one approach and solution item.
          </p>
          <label className="flex items-center gap-2 text-[13px] text-white/70">
            <input type="checkbox" checked={form.publishedAr} onChange={(e) => set('publishedAr', e.target.checked)} className="accent-teal" />
            Published (Arabic) — منشور بالعربية
          </label>
        </>
      )}

      {submitError ? (
        <p className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-[13px] text-red-400">
          {submitError}
        </p>
      ) : null}
      {Object.keys(errors).length > 0 ? (
        <p className="text-[13px] text-red-400">Please fill in all required fields before saving.</p>
      ) : null}

      <div className="flex gap-3 pt-2">
        <button type="button" onClick={handleSave} disabled={saving} className="rounded-lg bg-teal px-5 py-2 text-[13px] font-semibold text-void disabled:opacity-50">
          {saving ? 'Saving…' : isEdit ? 'Save changes' : 'Create project'}
        </button>
        {isEdit ? (
          <button type="button" onClick={handleDelete} className="rounded-lg border border-red-500/30 px-5 py-2 text-[13px] font-semibold text-red-400 hover:bg-red-500/10">
            Delete
          </button>
        ) : null}
        <button type="button" onClick={() => router.push('/admin/portfolio')} className="rounded-lg border border-white/10 px-5 py-2 text-[13px] text-white/50 hover:text-white">
          Cancel
        </button>
      </div>
    </div>
  )
}

function SeoFields({
  title, description, keywords, onChange, rtl,
}: {
  title: string
  description: string
  keywords: string
  onChange: (key: 'title' | 'description' | 'keywords', value: string) => void
  rtl?: boolean
}) {
  const dir = rtl ? 'rtl' : undefined
  const cls = `${inp()} ${rtl ? 'text-right' : ''}`
  return (
    <div className="rounded-lg border border-white/10 p-4">
      <p className="mb-3 text-[13px] font-medium text-white/70">SEO (optional)</p>
      <div className="space-y-3">
        <input dir={dir} value={title} onChange={(e) => onChange('title', e.target.value)} placeholder="SEO title" className={cls} />
        <textarea dir={dir} value={description} onChange={(e) => onChange('description', e.target.value)} rows={2} placeholder="SEO description" className={cls} />
        <input dir={dir} value={keywords} onChange={(e) => onChange('keywords', e.target.value)} placeholder="Keywords, comma-separated" className={cls} />
      </div>
    </div>
  )
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="mb-1.5 block text-[13px] font-medium text-white/70">{label}</label>
      {children}
      {error ? <p className="mt-1 text-[11px] text-red-400">{error}</p> : null}
    </div>
  )
}

function inp(error?: string) {
  return [
    'w-full rounded-lg border bg-white/5 px-3 py-2 text-[13px] text-white placeholder-white/30 outline-none',
    error
      ? 'border-red-500/60 focus:border-red-500 focus:ring-1 focus:ring-red-500/30'
      : 'border-white/10 focus:border-teal/50 focus:ring-1 focus:ring-teal/30',
  ].join(' ')
}
