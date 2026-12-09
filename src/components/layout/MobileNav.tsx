'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { ChevronDown, Menu, X } from 'lucide-react'
import { Wordmark } from '@/components/brand/Wordmark'
import { ButtonLink } from '@/components/ui/Button'
import { cn } from '@/lib/utils'
import { primaryNav, primaryNavAr, type NavItem } from './nav'

interface MobileNavProps {
  locale?: 'en' | 'ar'
}

export function MobileNav({ locale = 'en' }: MobileNavProps) {
  const [open, setOpen] = useState(false)
  const [openSection, setOpenSection] = useState<string | null>(null)
  const [openGroup, setOpenGroup] = useState<string | null>(null)
  const baseNav = locale === 'ar' ? primaryNavAr : primaryNav
  const workItem: NavItem = { label: locale === 'ar' ? 'أعمالنا' : 'Work', href: locale === 'ar' ? '/ar/work' : '/work' }
  const productsItem: NavItem = {
    label: locale === 'ar' ? 'منتجاتنا' : 'Products',
    href: locale === 'ar' ? '/ar/products' : '/products',
  }
  const aboutIndex = baseNav.findIndex((item) => item.href.endsWith('/about'))
  const nav = [...baseNav.slice(0, aboutIndex + 1), workItem, productsItem, ...baseNav.slice(aboutIndex + 1)]
  const viewAllLabel = (label: string) => (locale === 'ar' ? `عرض كل ${label}` : `View all ${label.toLowerCase()}`)

  const closeMenu = () => {
    setOpen(false)
    setOpenSection(null)
    setOpenGroup(null)
  }

  const toggleSection = (href: string) => {
    setOpenSection((current) => (current === href ? null : href))
    setOpenGroup(null)
  }

  const toggleGroup = (key: string) => {
    setOpenGroup((current) => (current === key ? null : key))
  }
  const homeHref = locale === 'ar' ? '/ar' : '/'
  const auditLabel = locale === 'ar' ? 'تدقيق مجاني' : 'Get a Free Audit'
  const openLabel = locale === 'ar' ? 'فتح القائمة' : 'Open menu'
  const closeLabel = locale === 'ar' ? 'إغلاق القائمة' : 'Close menu'
  const dialogLabel = locale === 'ar' ? 'التنقل الرئيسي' : 'Main navigation'
  const homeLabel = locale === 'ar' ? 'TechParadice — الرئيسية' : 'TechParadice — Home'

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeMenu()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <>
      <button
        type="button"
        className="inline-flex h-10 w-10 items-center justify-center rounded-md text-void/70 transition-colors hover:bg-void/5 hover:text-void dark:text-white/80 dark:hover:bg-white/5 dark:hover:text-white lg:hidden"
        aria-label={openLabel}
        aria-expanded={open}
        onClick={() => setOpen(true)}
      >
        <Menu size={22} />
      </button>

      {open ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={dialogLabel}
          className="fixed inset-0 z-[70] animate-fade-in overflow-y-auto bg-white dark:bg-void"
        >
          <div className="container-content flex h-16 items-center justify-between lg:h-20">
            <Link href={homeHref} aria-label={homeLabel} onClick={closeMenu}>
              <Wordmark size="md" />
            </Link>
            <button
              type="button"
              onClick={closeMenu}
              aria-label={closeLabel}
              className="inline-flex h-10 w-10 items-center justify-center rounded-md text-void/70 hover:bg-void/5 hover:text-void dark:text-white/80 dark:hover:bg-white/5 dark:hover:text-white"
            >
              <X size={22} />
            </button>
          </div>

          <div className="container-content flex flex-col gap-8 pb-16 pt-6">
            <nav className="flex flex-col" aria-label={dialogLabel}>
              {nav.map((item) => {
                const rowClass =
                  'flex w-full items-center justify-between gap-3 py-4 text-start font-display text-h3 font-semibold text-void dark:text-white'

                if (!('groups' in item)) {
                  return (
                    <div key={item.href} className="border-b border-border-light dark:border-border-dark">
                      <Link href={item.href} onClick={closeMenu} className={rowClass}>
                        {item.label}
                      </Link>
                    </div>
                  )
                }

                const sectionOpen = openSection === item.href
                const sectionId = `mobile-nav-${item.href.replace(/\W+/g, '-')}`

                return (
                  <div key={item.href} className="border-b border-border-light dark:border-border-dark">
                    <button
                      type="button"
                      aria-expanded={sectionOpen}
                      aria-controls={sectionId}
                      onClick={() => toggleSection(item.href)}
                      className={rowClass}
                    >
                      {item.label}
                      <ChevronDown
                        size={20}
                        className={cn('shrink-0 text-void/50 transition-transform dark:text-white/60', sectionOpen && 'rotate-180')}
                      />
                    </button>

                    {sectionOpen ? (
                      <div id={sectionId} className="flex flex-col pb-4 ps-3">
                        {item.groups.map((group) => {
                          const groupKey = `${item.href}:${group.label}`
                          const groupOpen = openGroup === groupKey
                          const groupId = `${sectionId}-${group.items[0]?.href.replace(/\W+/g, '-') ?? 'group'}`

                          return (
                            <div key={group.label}>
                              <button
                                type="button"
                                aria-expanded={groupOpen}
                                aria-controls={groupId}
                                onClick={() => toggleGroup(groupKey)}
                                className="flex w-full items-center justify-between gap-3 py-2.5 text-start text-[13px] font-bold uppercase tracking-widest text-teal"
                              >
                                {group.label}
                                <ChevronDown
                                  size={16}
                                  className={cn('shrink-0 transition-transform', groupOpen && 'rotate-180')}
                                />
                              </button>

                              {groupOpen ? (
                                <ul id={groupId} className="flex flex-col gap-1 pb-2 ps-3">
                                  {group.items.map((c) => (
                                    <li key={c.href}>
                                      <Link
                                        href={c.href}
                                        onClick={closeMenu}
                                        className="block py-1.5 text-[15px] text-void/70 hover:text-teal dark:text-white/70"
                                      >
                                        {c.label}
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                              ) : null}
                            </div>
                          )
                        })}

                        <Link
                          href={item.href}
                          onClick={closeMenu}
                          className="mt-1 py-2.5 text-[15px] font-semibold text-void hover:text-teal dark:text-white"
                        >
                          {viewAllLabel(item.label)}
                        </Link>
                      </div>
                    ) : null}
                  </div>
                )
              })}
            </nav>

            <ButtonLink href={locale === 'ar' ? '/ar/contact' : '/contact'} size="lg" className="w-full">
              {locale === 'ar' ? 'تواصل معنا' : 'Contact Us'}
            </ButtonLink>
          </div>
        </div>
      ) : null}
    </>
  )
}
