import { ArrowRight } from 'lucide-react'
import { ButtonLink } from '@/components/ui/Button'

type Props = {
  heading?: string
  body?: string
  ctaHref?: string
  ctaLabel?: string
  secondaryHref?: string
  secondaryLabel?: string
}

export function CtaBanner({
  heading = 'Ready to move your digital goals forward?',
  body = 'Tell us what you want to achieve, and we’ll recommend a clear plan tailored to your priorities and budget.',
  ctaHref = '/free-audit',
  ctaLabel = 'Get a Free Audit',
  secondaryHref = '/work',
  secondaryLabel = 'See our work',
}: Props) {
  return (
    <section className="bg-white py-20 dark:bg-void lg:py-28">
      <div className="container-content">
        <div className="relative overflow-hidden rounded-3xl border border-border-light bg-gradient-to-br from-neutral-50 via-white to-white p-10 dark:border-border-dark dark:from-surface dark:via-void dark:to-void sm:p-14 lg:p-20">
          <span
            aria-hidden
            className="pointer-events-none absolute -end-12 -top-12 font-display text-[280px] font-extrabold leading-none text-teal/10"
          >
            /
          </span>
          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <h2 className="heading-h2 text-balance text-void dark:text-white">{heading}</h2>
              <p className="mt-4 text-body-lg text-void/70 dark:text-white/70">{body}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href={ctaHref} size="lg">
                {ctaLabel}
                <ArrowRight size={16} className="rtl:rotate-180" />
              </ButtonLink>
              <ButtonLink href={secondaryHref} variant="secondary" size="lg">
                {secondaryLabel}
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
