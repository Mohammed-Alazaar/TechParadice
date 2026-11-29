'use client'

import { useState } from 'react'
import { Faq } from '@/components/sections/Faq'
import { Section, SectionHeading } from '@/components/ui/Section'

export type FaqCategory = { title: string; items: { q: string; a: string }[] }

export function FaqDirectory({
  categories,
  labels,
  isArabic = false,
}: {
  categories: FaqCategory[]
  labels: { eyebrow: string; title: string; description: string; allQuestions: string }
  isArabic?: boolean
}) {
  const [active, setActive] = useState(0)

  return (
    <Section tone="surface" className="pt-0">
      <div dir={isArabic ? 'rtl' : 'ltr'}>
      <SectionHeading eyebrow={labels.eyebrow} title={labels.title} description={labels.description} />
      <div className="mt-10 flex flex-wrap gap-3" role="tablist" aria-label={labels.allQuestions}>
        {categories.map((category, index) => (
          <button
            key={category.title}
            type="button"
            role="tab"
            aria-selected={active === index}
            onClick={() => setActive(index)}
            className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition-colors ${active === index ? 'border-teal bg-teal text-void' : 'border-border-light text-void hover:border-teal dark:border-border-dark dark:text-white'}`}
          >
            {category.title}
          </button>
        ))}
      </div>
      <div className="mt-8 max-w-4xl" role="tabpanel">
        <Faq key={active} items={categories[active].items} />
      </div>
      </div>
    </Section>
  )
}
