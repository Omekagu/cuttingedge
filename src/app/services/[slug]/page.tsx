import { notFound } from 'next/navigation'
import Link from 'next/link'

import type { Metadata } from 'next'
import { absoluteUrl, createPageMetadata, serializeJsonLd } from '@/lib/seo'
import Navbar from '@/components/Navbar/Navbar'
import Footer from '@/components/Footer/Footer'
import { getService, services } from '../data'
import styles from './page.module.scss'

const serviceSeo: Record<string, { title: string; description: string }> = {
  'operational-efficiency': {
    title: 'Hotel Operational Efficiency Consulting',
    description:
      'Improve hotel operations, manage costs and strengthen guest satisfaction with CEPSL operational efficiency consulting for hospitality businesses in Nigeria.'
  },
  'hospitality-development': {
    title: 'Hotel Development & Renovation',
    description:
      'Plan hotel development, renovation and facility upgrades in Nigeria with CEPSL hospitality project management and FF&E procurement support.'
  },
  'setup-equipping-management': {
    title: 'Hotel Setup & Equipping Services',
    description:
      'Prepare hotels for opening with setup, equipping, workforce training, guest experience and revenue management services from CEPSL in Nigeria.'
  },
  'corporate-funding-advisory': {
    title: 'Hotel Project Funding & Financial Advisory',
    description:
      'Explore funding structures and financial advisory for hotel projects in Nigeria with CEPSL corporate funding and investment brokerage support.'
  },
  'design-technical-support': {
    title: 'Hotel Design & Technical Support',
    description:
      'Plan hotel architecture, MEP, fire safety, interiors and smart networks with CEPSL hospitality design and technical support in Nigeria.'
  },
  'hospitality-360': {
    title: 'End-to-End Hospitality Project Solutions',
    description:
      'Get end-to-end hospitality project advisory, turnaround and recovery for hotel investors and developers across Nigeria with CEPSL.'
  },
  'asset-management': {
    title: 'Hotel Asset Management',
    description:
      'Protect and grow hotel investment value with CEPSL hospitality asset management, capital expenditure oversight and maintenance planning.'
  }
}

export async function generateStaticParams () {
  return services.map(s => ({ slug: s.slug }))
}

export async function generateMetadata ({
  params
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const service = getService(slug)
  if (!service) return {}
  const seo = serviceSeo[slug]
  return {
    ...createPageMetadata({
      title: seo?.title ?? service.label,
      description: seo?.description ?? service.description,
      path: `/services/${slug}/`
    })
  }
}

export default async function ServicePage ({
  params
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const service = getService(slug)
  if (!service) notFound()

  const otherServices = services.filter(s => s.slug !== slug)
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.label,
    serviceType: service.label,
    description: service.description,
    url: absoluteUrl(`/services/${slug}/`),
    provider: { '@id': absoluteUrl('/#organization') },
    areaServed: [
      { '@type': 'Country', name: 'Nigeria' },
      { '@type': 'Place', name: 'West Africa' }
    ]
  }

  return (
    <>
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(serviceSchema) }}
      />
      <Navbar />

      <main>
        {/* Hero */}
        <section className={`${styles.hero} ${styles[service.color]}`}>
          <div className={styles.heroInner}>
            <Link href='/#services' className={styles.back}>
              <svg
                width='16'
                height='16'
                viewBox='0 0 24 24'
                fill='none'
                stroke='currentColor'
                strokeWidth='2.5'
              >
                <path d='M19 12H5M12 19l-7-7 7-7' />
              </svg>
              All Services
            </Link>
            <span className={styles.eyebrow}>CEPSL Service Pillar</span>
            <h1>{service.label}</h1>
            <p className={styles.tagline}>{service.tagline}</p>
          </div>
        </section>

        {/* Overview */}
        <section className={styles.overview}>
          <div className={styles.container}>
            <div className={styles.overviewGrid}>
              <div className={styles.overviewText}>
                <h2>Service Overview</h2>
                <p>{service.description}</p>
                <div className={styles.fee}>
                  <div>
                    <strong>Engagement Fee</strong>
                    <p>{service.engagementFee}</p>
                  </div>
                </div>
              </div>
              <div className={styles.whyCard}>
                <h3>Why This Matters</h3>
                <p>{service.why}</p>
                <a href='#contact-cta' className={styles.ctaBtn}>
                  Engage This Service
                  <svg
                    width='14'
                    height='14'
                    viewBox='0 0 24 24'
                    fill='none'
                    stroke='currentColor'
                    strokeWidth='2.5'
                    strokeLinecap='round'
                    strokeLinejoin='round'
                  >
                    <path d='M5 12h14M12 5l7 7-7 7' />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Breakdown */}
        <section className={styles.breakdown}>
          <div className={styles.container}>
            <h2>Service Breakdown</h2>
            <div className={styles.breakdownGrid}>
              {service.breakdown.map(b => (
                <div
                  key={b.title}
                  className={`${styles.breakdownCard} ${styles[service.color]}`}
                >
                  <h3>{b.title}</h3>
                  <p className={styles.breakdownDesc}>{b.description}</p>
                  <div className={styles.activitiesBlock}>
                    <strong>Key Activities</strong>
                    <p>{b.activities}</p>
                  </div>
                  <div className={styles.benefitsBlock}>
                    <strong>Benefits</strong>
                    <p>{b.benefits}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Band */}
        <section id='contact-cta' className={styles.ctaBand}>
          <div className={styles.container}>
            <div className={styles.ctaContent}>
              <h2>Ready to Get Started?</h2>
              <p>
                Contact our team to discuss how this service applies to your
                specific hospitality project.
              </p>
              <div className={styles.ctaActions}>
                <Link href='/quote' className={styles.btnPrimary}>
                  Request a Proposal
                </Link>
                <a
                  href='mailto:info@cuttingedgeltd.com'
                  className={styles.btnOutline}
                >
                  Email Us
                </a>
                <a href='tel:+2349062230075' className={styles.btnOutline}>
                  Call Us
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Other Services */}
        <section className={styles.others}>
          <div className={styles.container}>
            <h2>Explore Other Services</h2>
            <div className={styles.othersGrid}>
              {otherServices.slice(0, 3).map(s => (
                <Link
                  key={s.slug}
                  href={`/services/${s.slug}`}
                  className={`${styles.otherCard} ${styles[s.color]}`}
                >
                  <h3>{s.label}</h3>
                  <p>{s.tagline}</p>
                  <span>
                    Learn More
                    <svg
                      width='12'
                      height='12'
                      viewBox='0 0 24 24'
                      fill='none'
                      stroke='currentColor'
                      strokeWidth='2.5'
                    >
                      <path d='M5 12h14M12 5l7 7-7 7' />
                    </svg>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
