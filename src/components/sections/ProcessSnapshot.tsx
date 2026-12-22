import { Section, SectionHeading } from '@/components/ui/Section'

const copy = {
  en: {
    eyebrow: 'How we work',
    title: 'From discovery to growth,',
    highlight: 'a clear path.',
    description:
      'A practical overview of how we move from shared goals to delivery, measurement, and ongoing improvement.',
    steps: [
      { n: '01', label: 'Discover', body: 'Goals, constraints, success metrics.' },
      { n: '02', label: 'Design', body: 'Flows, prototypes, a shared language.' },
      { n: '03', label: 'Build', body: 'Focused sprints, regular previews, clear progress.' },
      { n: '04', label: 'Launch', body: 'Go-live support, analytics, and performance checks.' },
      { n: '05', label: 'Grow', body: 'Measure results, improve continuously, scale what works.' },
    ],
  },
  ar: {
    eyebrow: 'كيف نعمل',
    title: 'من الاكتشاف إلى النمو،',
    highlight: 'مسار واضح.',
    description:
      'نظرة عملية على كيفية انتقالنا من الأهداف المشتركة إلى التنفيذ والقياس والتحسين المستمر.',
    steps: [
      { n: '01', label: 'الاكتشاف', body: 'الأهداف والقيود ومؤشرات النجاح.' },
      { n: '02', label: 'التصميم', body: 'مسارات الاستخدام والنماذج الأولية ولغة تصميم مشتركة.' },
      { n: '03', label: 'التطوير', body: 'مراحل عمل مركزة، ومعاينات منتظمة، وتقدم واضح.' },
      { n: '04', label: 'الإطلاق', body: 'دعم الإطلاق والتحليلات وفحوص الأداء.' },
      { n: '05', label: 'النمو', body: 'قياس النتائج، والتحسين المستمر، والتوسع فيما ينجح.' },
    ],
  },
}

export function ProcessSnapshot({ locale = 'en' }: { locale?: 'en' | 'ar' }) {
  const t = copy[locale]

  return (
    <Section tone="void">
      <SectionHeading
        eyebrow={t.eyebrow}
        title={
          <>
            {t.title} <span className="text-teal">{t.highlight}</span>
          </>
        }
        description={t.description}
      />

      <ol className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
        {t.steps.map((s, i) => (
          <li key={s.n} className="relative">
            <div className="flex items-baseline gap-2">
              <span className="font-display text-[32px] font-extrabold text-teal">
                {s.n}
              </span>
              {i < t.steps.length - 1 ? (
                <span aria-hidden className="hidden h-px flex-1 bg-border-light dark:bg-border-dark lg:block" />
              ) : null}
            </div>
            <h3 className="mt-4 font-display text-h4 font-semibold text-void dark:text-white">
              {s.label}
            </h3>
            <p className="mt-1 text-[14px] text-void/60 dark:text-white/60">{s.body}</p>
          </li>
        ))}
      </ol>
    </Section>
  )
}
