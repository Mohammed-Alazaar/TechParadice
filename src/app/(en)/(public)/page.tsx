import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Code2, Layers3, Signal } from 'lucide-react'
import { buildMetadata } from '@/lib/seo'
import { LogoCloud } from '@/components/sections/LogoCloud'
import { WhyUs } from '@/components/sections/WhyUs'
import { FeaturedWork } from '@/components/sections/FeaturedWork'
import { ProcessSnapshot } from '@/components/sections/ProcessSnapshot'
import { Testimonial } from '@/components/sections/Testimonial'
import { CtaBanner } from '@/components/sections/CtaBanner'

export const revalidate = 300

export const metadata: Metadata = buildMetadata({
  title: 'TechParadice | Digital Solutions for Business Growth',
  description:
    'We develop websites and digital products, improve your online visibility, and help you grow with practical, reliable solutions.',
  path: '/',
})

const services = [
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
]

export default function HomePage() {
  return (
    <div className="home-page">
      <section className="home-hero">
        <div className="home-inner home-hero-grid">
          <div className="home-hero-copy">
            <h1>Digital Solutions for Business Growth.</h1>
            <span aria-hidden="true" className="home-rule" />
            <p>We develop websites and digital products, improve your online visibility, and help you grow with practical, reliable solutions.</p>
            <div className="home-actions">
              <Link className="home-button home-button-primary" href="/services">Explore Our Services</Link>
              <Link className="home-button home-button-secondary" href="/contact">Contact Us</Link>
            </div>
          </div>
          <div className="home-photo home-photo-hero" role="img" aria-label="A bright, modern office with a team collaborating around a meeting table" />
        </div>
      </section>

      <section className="home-services" aria-labelledby="home-services-title">
        <div className="home-inner">
          <h2 className="home-eyebrow" id="home-services-title">Our Services</h2>
          <ul className="home-service-list">
            {services.map(({ title, description, href, Icon }) => (
              <li className="home-service" key={title}>
                <Icon className="home-service-icon" aria-hidden="true" strokeWidth={1.7} />
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <Link href={href}>Learn more <ArrowRight size={16} aria-hidden="true" /></Link>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="home-about">
        <div className="home-inner home-about-grid">
          <div className="home-photo home-photo-about" role="img" aria-label="Laptop and coffee on a sunlit office desk" />
          <div className="home-about-copy">
            <p className="home-eyebrow">About TechParadice</p>
            <h2>A technology partner for long-term growth.</h2>
            <p>We are a technology and digital solutions company that helps businesses build, improve, and grow their digital presence through development, marketing, and smart automation.</p>
            <Link className="home-button home-button-primary home-about-button" href="/about">Learn More <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      <div className="home-legacy-sections">
        <LogoCloud />
        <WhyUs />
        <FeaturedWork />
        <ProcessSnapshot />
        <Testimonial />
        <CtaBanner />
      </div>
    </div>
  )
}
