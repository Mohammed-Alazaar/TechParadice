import Link from 'next/link'
import { Wordmark } from '@/components/brand/Wordmark'
import { BRAND } from '@/lib/utils'

interface FooterProps {
  locale?: 'en' | 'ar'
}

export async function Footer({ locale = 'en' }: FooterProps) {
  const isAr = locale === 'ar'
  const p = isAr ? '/ar' : ''
  const links = isAr
    ? [
        { href: `${p}/services`, label: 'الخدمات' },
        { href: `${p}/about`, label: 'من نحن' },
        { href: `${p}/work`, label: 'أعمالنا' },
        { href: `${p}/blog`, label: 'المدونة' },
        { href: `${p}/startups`, label: 'للشركات الناشئة' },
        { href: `${p}/contact`, label: 'تواصل' },
        { href: `${p}/faq`, label: 'الأسئلة الشائعة' },
      ]
    : [
        { href: `${p}/services`, label: 'Services' },
        { href: `${p}/about`, label: 'About' },
        { href: `${p}/work`, label: 'Work' },
        { href: `${p}/blog`, label: 'Insights' },
        { href: `${p}/startups`, label: 'Startups' },
        { href: `${p}/contact`, label: 'Contact' },
        { href: `${p}/faq`, label: 'FAQ' },
      ]

  return (
    <footer className="home-footer">
      <div className="home-inner home-footer-main">
        <Link href={isAr ? '/ar' : '/'} aria-label="TechParadice home"><Wordmark size="md" tone="on-light" /></Link>
        <nav aria-label={isAr ? 'روابط التذييل' : 'Footer navigation'}>
          {links.map((link) => <Link key={link.href} href={link.href}>{link.label}</Link>)}
          <Link href={`${p}/privacy-policy`}>{isAr ? 'الخصوصية' : 'Privacy'}</Link>
          <Link href={`${p}/terms`}>{isAr ? 'الشروط' : 'Terms'}</Link>
        </nav>
        <p>© {new Date().getFullYear()} {BRAND.name}. {isAr ? 'جميع الحقوق محفوظة.' : 'All rights reserved.'}</p>
      </div>
    </footer>
  )
}
