'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { ImageUpload } from '@/components/admin/ImageUpload'

type ProductData = {
  slug: string
  name: string
  website?: string
  cover?: string
  tech?: string[]
  order?: number
  category: string
  tagline: string
  summary: string
  features?: string[]
  tags?: string[]
  launch?: string
  seoTitle?: string
  seoDescription?: string
  keywords?: string[]
  published?: boolean
  categoryAr?: string
  taglineAr?: string
  summaryAr?: string
  featuresAr?: string[]
  tagsAr?: string[]
  launchAr?: string
  seoTitleAr?: string
  seoDescriptionAr?: string
  keywordsAr?: string[]
  publishedAr?: boolean
}

function slugify(str: string) {
  return str.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}

const list = (v: string, sep: string | RegExp = ',') => v.split(sep).map((s) => s.trim()).filter(Boolean)
const AR_SEP = /[,،]/

const REQUIRED = ['slug', 'name', 'category', 'tagline', 'summary']

export function ProductForm({ initialData }: { initialData?: ProductData }) {
  const router = useRouter()
  const isEdit = Boolean(initialData?.slug)
  const [tab, setTab] = useState<'en' | 'ar'>('en')
  const d = initialData

  const [form, setForm] = useState({
    slug: d?.slug ?? '',
    name: d?.name ?? '',
    website: d?.website ?? '',
    cover: d?.cover ?? '',
    tech: d?.tech?.join('\n') ?? '',
    order: d?.order != null ? String(d.order) : '',
    category: d?.category ?? '',
    tagline: d?.tagline ?? '',
    summary: d?.summary ?? '',
    features: d?.features?.join('\n') ?? '',
    tags: d?.tags?.join(', ') ?? '',
    launch: d?.launch ?? '',
    seoTitle: d?.seoTitle ?? '',
    seoDescription: d?.seoDescription ?? '',
    keywords: d?.keywords?.join(', ') ?? '',
    published: d?.published ?? true,
    categoryAr: d?.categoryAr ?? '',
    taglineAr: d?.taglineAr ?? '',
    summaryAr: d?.summaryAr ?? '',
    featuresAr: d?.featuresAr?.join('\n') ?? '',
    tagsAr: d?.tagsAr?.join('، ') ?? '',
    launchAr: d?.launchAr ?? '',
    seoTitleAr: d?.seoTitleAr ?? '',
    seoDescriptionAr: d?.seoDescriptionAr ?? '',
    keywordsAr: d?.keywordsAr?.join('، ') ?? '',
    publishedAr: d?.publishedAr ?? false,
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [saving, setSaving] = useState(false)
  const [submitError, setSubmitError] = useState('')

  type Key = keyof typeof form

  function set<K extends Key>(key: K, value: (typeof form)[K]) {
    setErrors((e) => {
      const next = { ...e }
      delete next[key]
      return next
    })
    setForm((f) => {
      const next = { ...f, [key]: value }
      if (key === 'name' && !isEdit && (f.slug === '' || f.slug === slugify(f.name))) {
        next.slug = slugify(value as string)
      }
      return next
    })
  }

  function validate() {
    const next: Record<string, string> = {}
    for (const field of REQUIRED) {
      if (!String(form[field as Key]).trim()) next[field] = 'This field is required'
    }
    setErrors(next)
    if (Object.keys(next).length) setTab('en')
    return Object.keys(next).length === 0
  }

  async function handleSave() {
    if (!validate()) return
    setSaving(true)
    setSubmitError('')

    const payload = {
      slug: form.slug.trim(),
      name: form.name.trim(),
      website: form.website.trim(),
      cover: form.cover,
      tech: list(form.tech, '\n'),
      order: form.order ? Number(form.order) : 100,
      category: form.category.trim(),
      tagline: form.tagline.trim(),
      summary: form.summary.trim(),
      features: list(form.features, '\n'),
      tags: list(form.tags),
      launch: form.launch.trim(),
      seoTitle: form.seoTitle.trim(),
      seoDescription: form.seoDescription.trim(),
      keywords: list(form.keywords),
      published: form.published,
      categoryAr: form.categoryAr.trim(),
      taglineAr: form.taglineAr.trim(),
      summaryAr: form.summaryAr.trim(),
      featuresAr: list(form.featuresAr, '\n'),
      tagsAr: list(form.tagsAr, AR_SEP),
      launchAr: form.launchAr.trim(),
      seoTitleAr: form.seoTitleAr.trim(),
      seoDescriptionAr: form.seoDescriptionAr.trim(),
      keywordsAr: list(form.keywordsAr, AR_SEP),
      publishedAr: form.publishedAr,
    }

    const res = await fetch(isEdit ? `/api/admin/products/${initialData!.slug}` : '/api/admin/products', {
      method: isEdit ? 'PUT' : 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })

    if (res.ok) {
      router.push('/admin/products')
      router.refresh()
    } else {
      const data = await res.json().catch(() => ({}))
      setSubmitError(data.error ?? 'Failed to save')
      setSaving(false)
    }
  }

  async function handleDelete() {
    if (!confirm(`Delete "${form.name}"? It will be removed from the website in English and Arabic.`)) return
    await fetch(`/api/admin/products/${initialData!.slug}`, { method: 'DELETE' })
    router.push('/admin/products')
    router.refresh()
  }

  const ar = (extra = '') => `${inp()} text-right ${extra}`

  return (
    <div className="max-w-2xl space-y-5">
      <div className="flex w-fit gap-2 rounded-lg border border-white/10 bg-white/5 p-1">
        {(['en', 'ar'] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={`rounded-md px-4 py-1.5 text-[13px] font-semibold transition-colors ${
              tab === t ? 'bg-teal text-void' : 'text-white/60 hover:text-white'
            }`}
          >
            {t === 'en' ? 'English' : 'العربية'}
          </button>
        ))}
      </div>

      {tab === 'en' ? (
        <>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Product name (same in both languages)" error={errors.name}>
              <input value={form.name} onChange={(e) => set('name', e.target.value)} className={inp(errors.name)} />
            </Field>
            <Field label="Slug (URL: /products/slug)" error={errors.slug}>
              <input value={form.slug} onChange={(e) => set('slug', e.target.value)} className={inp(errors.slug)} dir="ltr" />
            </Field>
            <Field label="Website (live preview and Try buttons)">
              <input value={form.website} onChange={(e) => set('website', e.target.value)} className={inp()} placeholder="https://example.com" dir="ltr" />
            </Field>
            <Field label="Order on /products (1 = first)">
              <input type="number" min={1} value={form.order} onChange={(e) => set('order', e.target.value)} className={inp()} />
            </Field>
            <Field label="Category (e.g. PDF editor)" error={errors.category}>
              <input value={form.category} onChange={(e) => set('category', e.target.value)} className={inp(errors.category)} />
            </Field>
            <Field label="Launch note (optional)">
              <input value={form.launch} onChange={(e) => set('launch', e.target.value)} className={inp()} placeholder="Product Hunt, 12 December 2026" />
            </Field>
          </div>
          <Field label="Tagline (one line on the card)" error={errors.tagline}>
            <input value={form.tagline} onChange={(e) => set('tagline', e.target.value)} className={inp(errors.tagline)} />
          </Field>
          <Field label="Summary (opening paragraph on the product page)" error={errors.summary}>
            <textarea value={form.summary} onChange={(e) => set('summary', e.target.value)} rows={3} className={inp(errors.summary)} />
          </Field>
          <Field label="Features (one per line)">
            <textarea value={form.features} onChange={(e) => set('features', e.target.value)} rows={6} className={inp()} />
          </Field>
          <div className="grid grid-cols-2 gap-4">
            <Field label="Tags (comma-separated)">
              <input value={form.tags} onChange={(e) => set('tags', e.target.value)} className={inp()} placeholder="Free, Privacy-first" />
            </Field>
            <Field label="Built with (one per line, same in both languages)">
              <textarea value={form.tech} onChange={(e) => set('tech', e.target.value)} rows={3} className={inp()} />
            </Field>
          </div>
          <Seo
            title={form.seoTitle}
            description={form.seoDescription}
            keywords={form.keywords}
            onTitle={(v) => set('seoTitle', v)}
            onDescription={(v) => set('seoDescription', v)}
            onKeywords={(v) => set('keywords', v)}
          />
          <ImageUpload
            value={form.cover}
            onChange={(url) => set('cover', url)}
            label="Cover image (optional; without one, a live screenshot of the website is used)"
          />
          <label className="flex items-center gap-2 text-[13px] text-white/70">
            <input type="checkbox" checked={form.published} onChange={(e) => set('published', e.target.checked)} className="accent-teal" />
            Published (English)
          </label>
        </>
      ) : (
        <>
          <div className="rounded-lg border border-amber-500/20 bg-amber-500/5 px-3 py-2 text-[12px] text-amber-400">
            Arabic content is served at <code dir="ltr">/ar/products/{form.slug || '[slug]'}</code>. Name, website, order, &quot;built with&quot; and cover image are shared with English.
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Field label="الفئة (Category in Arabic)">
              <input dir="rtl" value={form.categoryAr} onChange={(e) => set('categoryAr', e.target.value)} className={ar()} />
            </Field>
            <Field label="ملاحظة الإطلاق (Launch note in Arabic)">
              <input dir="rtl" value={form.launchAr} onChange={(e) => set('launchAr', e.target.value)} className={ar()} />
            </Field>
          </div>
          <Field label="الشعار (Tagline in Arabic)">
            <input dir="rtl" value={form.taglineAr} onChange={(e) => set('taglineAr', e.target.value)} className={ar()} />
          </Field>
          <Field label="الملخص (Summary in Arabic)">
            <textarea dir="rtl" value={form.summaryAr} onChange={(e) => set('summaryAr', e.target.value)} rows={3} className={ar()} />
          </Field>
          <Field label="المزايا (Features in Arabic, one per line)">
            <textarea dir="rtl" value={form.featuresAr} onChange={(e) => set('featuresAr', e.target.value)} rows={6} className={ar()} />
          </Field>
          <Field label="الوسوم (Tags in Arabic, comma-separated)">
            <input dir="rtl" value={form.tagsAr} onChange={(e) => set('tagsAr', e.target.value)} className={ar()} />
          </Field>
          <Seo
            rtl
            title={form.seoTitleAr}
            description={form.seoDescriptionAr}
            keywords={form.keywordsAr}
            onTitle={(v) => set('seoTitleAr', v)}
            onDescription={(v) => set('seoDescriptionAr', v)}
            onKeywords={(v) => set('keywordsAr', v)}
          />
          <p className="text-[12px] text-white/40">The Arabic page goes live only when it is published and has a tagline and summary.</p>
          <label className="flex items-center gap-2 text-[13px] text-white/70">
            <input type="checkbox" checked={form.publishedAr} onChange={(e) => set('publishedAr', e.target.checked)} className="accent-teal" />
            Published (Arabic) — منشور بالعربية
          </label>
        </>
      )}

      {submitError ? (
        <p className="rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-[13px] text-red-400">{submitError}</p>
      ) : null}
      {Object.keys(errors).length > 0 ? (
        <p className="text-[13px] text-red-400">Please fill in all required fields before saving.</p>
      ) : null}

      <div className="flex gap-3 pt-2">
        <button type="button" onClick={handleSave} disabled={saving} className="rounded-lg bg-teal px-5 py-2 text-[13px] font-semibold text-void disabled:opacity-50">
          {saving ? 'Saving…' : isEdit ? 'Save changes' : 'Create product'}
        </button>
        {isEdit ? (
          <button type="button" onClick={handleDelete} className="rounded-lg border border-red-500/30 px-5 py-2 text-[13px] font-semibold text-red-400 hover:bg-red-500/10">
            Delete
          </button>
        ) : null}
        <button type="button" onClick={() => router.push('/admin/products')} className="rounded-lg border border-white/10 px-5 py-2 text-[13px] text-white/50 hover:text-white">
          Cancel
        </button>
      </div>
    </div>
  )
}

function Seo(props: {
  title: string
  description: string
  keywords: string
  onTitle: (v: string) => void
  onDescription: (v: string) => void
  onKeywords: (v: string) => void
  rtl?: boolean
}) {
  const dir = props.rtl ? 'rtl' : undefined
  const cls = `${inp()} ${props.rtl ? 'text-right' : ''}`
  return (
    <div className="rounded-lg border border-white/10 p-4">
      <p className="mb-3 text-[13px] font-medium text-white/70">SEO (optional)</p>
      <div className="space-y-3">
        <input dir={dir} value={props.title} onChange={(e) => props.onTitle(e.target.value)} placeholder="SEO title" className={cls} />
        <textarea dir={dir} value={props.description} onChange={(e) => props.onDescription(e.target.value)} rows={2} placeholder="SEO description" className={cls} />
        <input dir={dir} value={props.keywords} onChange={(e) => props.onKeywords(e.target.value)} placeholder="Keywords, comma-separated" className={cls} />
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
