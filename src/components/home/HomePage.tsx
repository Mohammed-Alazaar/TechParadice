import Link from 'next/link'
import { ArrowRight, Code2, Layers3, Signal } from 'lucide-react'
import { LogoCloud } from '@/components/sections/LogoCloud'
import { WhyUs } from '@/components/sections/WhyUs'
import { FeaturedWork } from '@/components/sections/FeaturedWork'
import { ProcessSnapshot } from '@/components/sections/ProcessSnapshot'
import { Testimonial } from '@/components/sections/Testimonial'
import { CtaBanner } from '@/components/sections/CtaBanner'

const copy = {
  en: {
    heroTitle: 'Digital Solutions for Business Growth.',
    heroBody:
      'We develop websites and digital products, improve your online visibility, and help you grow with practical, reliable solutions.',
    exploreServices: 'Explore Our Services',
    contact: 'Contact Us',
    heroPhoto: 'A bright, modern office with a team collaborating around a meeting table',
    servicesTitle: 'Our Services',
    learnMore: 'Learn more',
    services: [
      {
        title: 'Website Development',
        description: 'Fast, secure, and scalable websites for businesses of any size.',
        href: '/services/web-development',
        Icon: Code2,
      },
      {
        title: 'SEO & Search Visibility',
        description: 'Improve your rankings, increase traffic, and attract the right customers.',
        href: '/services/seo',
        Icon: Signal,
      },
      {
        title: 'Digital Presence & Growth',
        description: 'A complete approach to grow your brand across web, search, and digital channels.',
        href: '/services',
        Icon: Layers3,
      },
    ],
    aboutPhoto: 'Laptop and coffee on a sunlit office desk',
    aboutEyebrow: 'About TechParadice',
    aboutTitle: 'A technology partner for long-term growth.',
    aboutBody:
      'We are a technology and digital solutions company that helps businesses build, improve, and grow their digital presence through development, marketing, and smart automation.',
    aboutCta: 'Learn More',
    cta: {},
  },
  ar: {
    heroTitle: 'حلول رقمية لنمو أعمالك.',
    heroBody:
      'نطوّر المواقع والمنتجات الرقمية، ونعزّز ظهورك على الإنترنت، ونساعدك على النمو بحلول عملية وموثوقة.',
    exploreServices: 'استكشف خدماتنا',
    contact: 'تواصل معنا',
    heroPhoto: 'مكتب عصري مضيء يتعاون فيه فريق عمل حول طاولة اجتماعات',
    servicesTitle: 'خدماتنا',
    learnMore: 'اعرف المزيد',
    services: [
      {
        title: 'تطوير المواقع الإلكترونية',
        description: 'مواقع سريعة وآمنة وقابلة للتوسع للشركات بمختلف أحجامها.',
        href: '/ar/services/web-development',
        Icon: Code2,
      },
      {
        title: 'SEO والظهور في نتائج البحث',
        description: 'حسّن ترتيبك في نتائج البحث، وزد زياراتك، واجذب العملاء المناسبين.',
        href: '/ar/services/seo',
        Icon: Signal,
      },
      {
        title: 'الحضور الرقمي والنمو',
        description: 'نهج متكامل لتنمية علامتك التجارية عبر الويب ومحركات البحث والقنوات الرقمية.',
        href: '/ar/services',
        Icon: Layers3,
      },
    ],
    aboutPhoto: 'حاسوب محمول وفنجان قهوة على مكتب تغمره أشعة الشمس',
    aboutEyebrow: 'عن TechParadice',
    aboutTitle: 'شريك تقني لنمو طويل الأمد.',
    aboutBody:
      'نحن شركة تقنية وحلول رقمية نساعد الشركات على بناء حضورها الرقمي وتحسينه وتنميته من خلال التطوير والتسويق والأتمتة الذكية.',
    aboutCta: 'اعرف المزيد',
    cta: {
      heading: 'هل أنت مستعد للمضي قدمًا نحو أهدافك الرقمية؟',
      body: 'أخبرنا بما تريد تحقيقه، وسنقترح خطة واضحة تناسب أولوياتك وميزانيتك.',
      ctaLabel: 'اطلب تدقيقك المجاني',
      ctaHref: '/ar/free-audit',
      secondaryLabel: 'شاهد أعمالنا',
      secondaryHref: '/ar/work',
    },
  },
}

/**
 * The homepage for both languages. English and Arabic share this one layout so
 * a design change always reaches both; only the copy and links differ.
 */
export function HomePage({ locale }: { locale: 'en' | 'ar' }) {
  const t = copy[locale]
  const prefix = locale === 'ar' ? '/ar' : ''

  return (
    <div className="home-page">
      <section className="home-hero">
        <div className="home-inner home-hero-grid">
          <div className="home-hero-copy">
            <h1>{t.heroTitle}</h1>
            <span aria-hidden="true" className="home-rule" />
            <p>{t.heroBody}</p>
            <div className="home-actions">
              <Link className="home-button home-button-primary" href={`${prefix}/services`}>{t.exploreServices}</Link>
              <Link className="home-button home-button-secondary" href={`${prefix}/contact`}>{t.contact}</Link>
            </div>
          </div>
          <div className="home-photo home-photo-hero" role="img" aria-label={t.heroPhoto} />
        </div>
      </section>

      <section className="home-services" aria-labelledby="home-services-title">
        <div className="home-inner">
          <h2 className="home-eyebrow" id="home-services-title">{t.servicesTitle}</h2>
          <ul className="home-service-list">
            {t.services.map(({ title, description, href, Icon }) => (
              <li className="home-service" key={title}>
                <Icon className="home-service-icon" aria-hidden="true" strokeWidth={1.7} />
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <Link href={href}>{t.learnMore} <ArrowRight size={16} aria-hidden="true" className="rtl:rotate-180" /></Link>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="home-about">
        <div className="home-inner home-about-grid">
          <div className="home-photo home-photo-about" role="img" aria-label={t.aboutPhoto} />
          <div className="home-about-copy">
            <p className="home-eyebrow">{t.aboutEyebrow}</p>
            <h2>{t.aboutTitle}</h2>
            <p>{t.aboutBody}</p>
            <Link className="home-button home-button-primary home-about-button" href={`${prefix}/about`}>{t.aboutCta} <ArrowRight size={16} aria-hidden="true" className="rtl:rotate-180" /></Link>
          </div>
        </div>
      </section>

      <div className="home-legacy-sections">
        <LogoCloud locale={locale} />
        <WhyUs locale={locale} />
        <FeaturedWork locale={locale} />
        <ProcessSnapshot locale={locale} />
        <Testimonial locale={locale} />
        <CtaBanner {...t.cta} />
      </div>
    </div>
  )
}
