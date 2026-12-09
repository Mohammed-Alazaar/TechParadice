'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ChevronDown } from 'lucide-react'
import { ButtonLink } from '@/components/ui/Button'
import { Wordmark } from '@/components/brand/Wordmark'
import { cn } from '@/lib/utils'
import { primaryNav, primaryNavAr, type NavItem, type NavItemGrouped } from './nav'
import { MobileNav } from './MobileNav'
import { LanguageSwitcher } from './LanguageSwitcher'
import { ThemeToggle } from './ThemeToggle'

interface HeaderProps {
  locale?: 'en' | 'ar'
}

export function Header({ locale = 'en' }: HeaderProps) {
  const pathname = usePathname()
  const isHome = pathname === '/' || pathname === '/ar'
  const nav = locale === 'ar' ? primaryNavAr : primaryNav
  const desktopNav = [
    nav.find((item) => item.href.endsWith('/services')),
    nav.find((item) => item.href.endsWith('/about')),
    { label: locale === 'ar' ? 'أعمالنا' : 'Work', href: locale === 'ar' ? '/ar/work' : '/work' },
    { label: locale === 'ar' ? 'منتجاتنا' : 'Products', href: locale === 'ar' ? '/ar/products' : '/products' },
    nav.find((item) => item.href.endsWith('/blog')),
  ].filter((item): item is NavItem => Boolean(item))
  const homeHref = locale === 'ar' ? '/ar' : '/'
  const auditHref = locale === 'ar' ? '/ar/free-audit' : '/free-audit'
  const auditLabel = locale === 'ar' ? 'تدقيق مجاني' : 'Get a Free Audit'
  const homeLabel = locale === 'ar' ? 'TechParadice — الرئيسية' : 'TechParadice — Home'
  const navLabel = locale === 'ar' ? 'التنقل الرئيسي' : 'Primary navigation'

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50',
        isHome && 'home-header',
        'border-b border-border-light bg-white dark:border-border-light dark:bg-white',
      )}
    >
      <div className="container-content flex h-16 items-center justify-between lg:h-20">
        <Link href={homeHref} aria-label={homeLabel} className="shrink-0">
          <Wordmark size="md" tone="on-light" />
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label={navLabel}>
          {desktopNav.map((item) => {
            if ('groups' in item) {
              const grouped = item as NavItemGrouped
              return (
                <div key={item.href} className="group relative">
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1 font-body text-[15px] font-medium text-void/70 transition-colors hover:text-void dark:text-white/80 dark:hover:text-white"
                  >
                    {item.label}
                    <ChevronDown size={14} className="transition-transform group-hover:rotate-180" />
                  </Link>
                  <div className="invisible absolute left-1/2 top-full z-50 mt-3 w-[520px] -translate-x-1/2 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100">
                    <div className="rounded-xl border border-border-light bg-white p-4 shadow-lg dark:border-border-dark dark:bg-surface">
                      <div className="grid grid-cols-2 gap-4">
                        {grouped.groups.map((group) => (
                          <div key={group.label}>
                            <p className="mb-2 px-2 text-[11px] font-bold uppercase tracking-widest text-teal">
                              {group.label}
                            </p>
                            {group.items.map((c) => (
                              <Link
                                key={c.href}
                                href={c.href}
                                className="block rounded-lg p-2.5 transition-colors hover:bg-void/5 dark:hover:bg-white/5"
                              >
                                <div className="font-display text-[14px] font-semibold text-void dark:text-white">
                                  {c.label}
                                </div>
                                <div className="mt-0.5 text-[12px] text-muted">{c.description}</div>
                              </Link>
                            ))}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                className="font-body text-[15px] font-medium text-void/70 transition-colors hover:text-void dark:text-white/80 dark:hover:text-white"
              >
                {item.label}
              </Link>
            )
          })}
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle locale={locale} />
          <LanguageSwitcher locale={locale} />
          <ButtonLink href={locale === 'ar' ? '/ar/contact' : '/contact'} size="sm" className={cn('hidden sm:inline-flex', isHome && 'home-header-contact')}>
            {locale === 'ar' ? 'تواصل معنا' : 'Contact Us'}
          </ButtonLink>
          <MobileNav locale={locale} />
        </div>
      </div>
    </header>
  )
}
