'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useState } from 'react'
import { CheckCircle2, Loader2 } from 'lucide-react'
import { Input, Textarea, Select } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import posthog from 'posthog-js'
import { Recaptcha, type RecaptchaExecutor } from './Recaptcha'

const quoteSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  company: z.string().optional(),
  projectType: z.string().min(1),
  budget: z.string().min(1),
  timeline: z.string().min(1),
  services: z.array(z.string()).min(1),
  message: z.string().min(10),
})

type QuoteInput = z.infer<typeof quoteSchema>

const copy = {
  en: {
    name: 'Your name', namePh: 'Jane Doe',
    email: 'Email', emailPh: 'jane@company.com',
    company: 'Company (optional)', companyPh: 'Your company',
    projectType: 'Project type',
    budget: 'Budget',
    timeline: 'Timeline',
    servicesLabel: 'Services you may need',
    message: 'Tell us about your project', messagePh: 'Share your goals, current challenges, and what success would look like.',
    send: 'Request a quote', sending: 'Sending…',
    captchaError: 'Complete the reCAPTCHA check before sending.',
    captchaUnavailable: 'Spam protection is unavailable. Please try again later.',
    successTitle: 'Thank you — your request is with us.',
    successBody: 'We review every request personally and aim to respond within one business day.',
    projectTypes: [
      { value: '', label: 'Choose…' },
      { value: 'new', label: 'New project' },
      { value: 'redesign', label: 'Redesign / rebuild' },
      { value: 'ongoing', label: 'Ongoing partnership' },
    ],
    budgets: [
      { value: '', label: 'Choose…' },
      { value: '0-500', label: '$0 – $500' },
      { value: '500-1000', label: '$500 – $1,000' },
      { value: '1000-2000', label: '$1,000 – $2,000' },
      { value: '2000-5000', label: '$2,000 – $5,000' },
      { value: '5000+', label: 'Above $5,000' },
    ],
    timelines: [
      { value: '', label: 'Choose…' },
      { value: 'urgent', label: 'ASAP' },
      { value: '1-3m', label: '1–3 months' },
      { value: '3-6m', label: '3–6 months' },
      { value: 'flex', label: 'Flexible' },
    ],
    services: [
      { slug: 'web-development', name: 'Website Development' },
      { slug: 'mobile-app-development', name: 'Mobile App Development' },
      { slug: 'ui-ux-design', name: 'Custom UI/UX Design' },
      { slug: 'seo', name: 'SEO' },
      { slug: 'content-creation', name: 'Content Creation' },
      { slug: 'paid-advertising', name: 'Paid Advertising' },
      { slug: 'voice-ai-receptionist', name: 'Voice AI Receptionist' },
      { slug: 'customer-support-ai', name: 'Customer Support AI' },
      { slug: 'sales-lead-qualification-ai', name: 'Sales & Lead Qualification AI' },
      { slug: 'business-analytics-ai', name: 'Business Analytics AI' },
      { slug: 'internal-knowledge-ai', name: 'Internal Knowledge AI' },
      { slug: 'meeting-executive-ai', name: 'Meeting & Executive AI' },
    ],
  },
  ar: {
    name: 'اسمك', namePh: 'أحمد محمد',
    email: 'البريد الإلكتروني', emailPh: 'ahmed@company.com',
    company: 'الشركة (اختياري)', companyPh: 'اسم شركتك',
    projectType: 'نوع المشروع',
    budget: 'الميزانية',
    timeline: 'الجدول الزمني',
    servicesLabel: 'الخدمات المطلوبة',
    message: 'أخبرنا عن مشروعك', messagePh: 'شاركنا أهدافك وتحدياتك الحالية وكيف تتصور النجاح.',
    send: 'اطلب عرض سعر', sending: 'جارٍ الإرسال…',
    captchaError: 'أكمل التحقق reCAPTCHA قبل الإرسال.',
    captchaUnavailable: 'الحماية من الرسائل المزعجة غير متاحة. حاول مرة أخرى لاحقًا.',
    successTitle: 'شكراً لك — وصلنا طلبك.',
    successBody: 'نراجع كل طلب شخصياً، ونسعى إلى الرد خلال يوم عمل واحد.',
    projectTypes: [
      { value: '', label: 'اختر…' },
      { value: 'new', label: 'مشروع جديد' },
      { value: 'redesign', label: 'إعادة تصميم أو إعادة بناء' },
      { value: 'ongoing', label: 'شراكة مستمرة' },
    ],
    budgets: [
      { value: '', label: 'اختر…' },
      { value: '0-500', label: '$0 – $500' },
      { value: '500-1000', label: '$500 – $1,000' },
      { value: '1000-2000', label: '$1,000 – $2,000' },
      { value: '2000-5000', label: '$2,000 – $5,000' },
      { value: '5000+', label: 'أكثر من $5,000' },
    ],
    timelines: [
      { value: '', label: 'اختر…' },
      { value: 'urgent', label: 'في أقرب وقت' },
      { value: '1-3m', label: '1–3 أشهر' },
      { value: '3-6m', label: '3–6 أشهر' },
      { value: 'flex', label: 'مرن' },
    ],
    services: [
      { slug: 'web-development', name: 'تطوير المواقع' },
      { slug: 'mobile-app-development', name: 'تطوير تطبيقات الجوال' },
      { slug: 'ui-ux-design', name: 'تصميم UI/UX مخصص' },
      { slug: 'seo', name: 'SEO' },
      { slug: 'content-creation', name: 'إنتاج المحتوى' },
      { slug: 'paid-advertising', name: 'الإعلانات المدفوعة' },
      { slug: 'voice-ai-receptionist', name: 'مساعد الاستقبال الذكي الصوتي' },
      { slug: 'customer-support-ai', name: 'مساعد خدمة العملاء الذكي' },
      { slug: 'sales-lead-qualification-ai', name: 'مساعد المبيعات وتأهيل العملاء' },
      { slug: 'business-analytics-ai', name: 'مساعد تحليل الأعمال الذكي' },
      { slug: 'internal-knowledge-ai', name: 'مساعد المعرفة الداخلية' },
      { slug: 'meeting-executive-ai', name: 'مساعد الاجتماعات والمدير التنفيذي' },
    ],
  },
}

interface QuoteFormProps {
  locale?: 'en' | 'ar'
}

export function QuoteForm({ locale = 'en' }: QuoteFormProps) {
  const [submitted, setSubmitted] = useState(false)
  const [recaptchaExecutor, setRecaptchaExecutor] = useState<RecaptchaExecutor | null>(null)
  const [captchaError, setCaptchaError] = useState('')
  const t = copy[locale]
  const {
    register,
    handleSubmit,
    formState: { isSubmitting },
    reset,
  } = useForm<QuoteInput>({
    resolver: zodResolver(quoteSchema),
    defaultValues: { services: [] },
  })

  async function onSubmit(data: QuoteInput) {
    if (!recaptchaExecutor) {
      setCaptchaError(t.captchaUnavailable)
      return
    }
    setCaptchaError('')
    let recaptchaToken: string
    try {
      recaptchaToken = await recaptchaExecutor('quote_submit')
    } catch {
      setCaptchaError(t.captchaUnavailable)
      return
    }
    const distinctId = posthog.get_distinct_id()
    const res = await fetch('/api/quote', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-POSTHOG-DISTINCT-ID': distinctId ?? '',
      },
      body: JSON.stringify({ ...data, recaptchaToken }),
    })
    if (res.ok) {
      posthog.identify(distinctId, { name: data.name, email: data.email, company: data.company })
      posthog.capture('quote_form_submitted', {
        project_type: data.projectType,
        budget: data.budget,
        timeline: data.timeline,
        services: data.services,
        services_count: data.services.length,
      })
      setSubmitted(true)
      reset()
    } else {
      setCaptchaError(res.status === 503 ? t.captchaUnavailable : t.captchaError)
    }
  }

  if (submitted) {
    return (
      <div className="rounded-2xl border border-teal/30 bg-teal/5 p-8 text-center">
        <CheckCircle2 className="mx-auto text-teal" size={36} />
        <h3 className="mt-4 heading-h3 text-void dark:text-white">{t.successTitle}</h3>
        <p className="mt-2 text-void/70 dark:text-white/70">{t.successBody}</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" aria-label={t.send}>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Input label={t.name} placeholder={t.namePh} {...register('name')} />
        <Input label={t.email} type="email" placeholder={t.emailPh} {...register('email')} />
      </div>

      <Input label={t.company} placeholder={t.companyPh} {...register('company')} />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Select label={t.projectType} {...register('projectType')} options={t.projectTypes} />
        <Select label={t.budget} {...register('budget')} options={t.budgets} />
        <Select label={t.timeline} {...register('timeline')} options={t.timelines} />
      </div>

      <fieldset>
        <legend className="mb-3 text-[13px] font-medium text-muted">{t.servicesLabel}</legend>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {t.services.map((s) => (
            <label
              key={s.slug}
              className="flex cursor-pointer items-start gap-3 rounded-md border border-border-light bg-white p-3 text-[14px] text-void/80 transition-colors hover:border-teal/40 hover:text-void dark:border-border-dark dark:bg-void dark:text-white/80 dark:hover:text-white"
            >
              <input
                type="checkbox"
                value={s.slug}
                {...register('services')}
                className="mt-0.5 h-4 w-4 accent-teal"
              />
              {s.name}
            </label>
          ))}
        </div>
      </fieldset>

      <Textarea label={t.message} placeholder={t.messagePh} {...register('message')} />

      <Recaptcha locale={locale} onReady={(executor) => setRecaptchaExecutor(() => executor)} unavailableMessage={t.captchaUnavailable} />
      {captchaError ? <p role="alert" className="text-sm text-red-500">{captchaError}</p> : null}

      <Button type="submit" size="lg" disabled={isSubmitting}>
        {isSubmitting ? (
          <>
            <Loader2 className="animate-spin" size={16} />
            {t.sending}
          </>
        ) : (
          t.send
        )}
      </Button>
    </form>
  )
}
