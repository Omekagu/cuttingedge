import Link from 'next/link'
import styles from './Services.module.scss'

const services = [
  {
    slug: 'operational-efficiency',
    label: 'Operational Efficiency',
    icon: (
      <svg
        viewBox='0 0 24 24'
        fill='none'
        stroke='currentColor'
        strokeWidth='1.5'
      >
        <path d='M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83' />
      </svg>
    ),
    description:
      'We help hospitality businesses improve operational performance through comprehensive efficiency assessments, resource workflow optimisation, green energy solutions, and smart utility management.',
    items: [
      'Efficiency Assessments',
      'Green Energy Solutions',
      'Smart Utility Management'
    ]
  },
  {
    slug: 'hospitality-development',
    label: 'Hospitality Development',
    icon: (
      <svg
        viewBox='0 0 24 24'
        fill='none'
        stroke='currentColor'
        strokeWidth='1.5'
      >
        <rect x='3' y='3' width='18' height='18' rx='2' />
        <path d='M3 9h18M9 21V9' />
      </svg>
    ),
    description:
      'We enhance the long-term value of hospitality assets through infrastructure restoration, facility upgrades, expansion projects, and FF&E solutions that align with operational objectives and evolving market demands.',
    items: [
      'Infrastructure Restoration',
      'FF&E Procurement & Revamp',
      'Facility Upgrade & Expansion'
    ]
  },
  {
    slug: 'setup-equipping-management',
    label: 'Set Up, Equipping & Management',
    featured: true,
    icon: (
      <svg
        viewBox='0 0 24 24'
        fill='none'
        stroke='currentColor'
        strokeWidth='1.5'
      >
        <path d='M12 20h9M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z' />
      </svg>
    ),
    description:
      'We support hotel set-up, equipping, branding, capacity building, and guest experience development — ensuring every property is ready to deliver exceptional service from day one of operation.',
    items: [
      'Hotel Set-Up & Equipping',
      'Branding & Capacity Building',
      'Guest Experience Development'
    ]
  },
  {
    slug: 'corporate-funding-advisory',
    label: 'Corporate Funding & Advisory',
    icon: (
      <svg
        viewBox='0 0 24 24'
        fill='none'
        stroke='currentColor'
        strokeWidth='1.5'
      >
        <line x1='12' y1='1' x2='12' y2='23' />
        <path d='M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6' />
      </svg>
    ),
    description:
      'We facilitate institutional funding, investment brokerage, debt and equity financing, and sweat equity solutions — helping transform viable hospitality concepts into fully financed, successful investments.',
    items: [
      'Institutional Funding & Brokerage',
      'Debt & Equity Financing',
      'Sweat Equity Solutions'
    ]
  },
  {
    slug: 'design-technical-support',
    label: 'Design & Technical Support',
    icon: (
      <svg
        viewBox='0 0 24 24'
        fill='none'
        stroke='currentColor'
        strokeWidth='1.5'
      >
        <circle cx='12' cy='12' r='3' />
        <path d='M19.07 4.93a10 10 0 0 1 0 14.14M4.93 4.93a10 10 0 0 0 0 14.14' />
      </svg>
    ),
    description:
      'Our technical expertise ensures hospitality developments are both functional and future-ready — covering architectural coordination, MEP systems, Fire & Life Safety, interior spatial planning, and smart network designs.',
    items: [
      'Architectural Design Coordination',
      'MEP & Fire Safety Systems',
      'Interior & Smart Networks'
    ]
  },
  {
    slug: 'hospitality-360',
    label: 'Hospitality 360° Suite',
    icon: (
      <svg
        viewBox='0 0 24 24'
        fill='none'
        stroke='currentColor'
        strokeWidth='1.5'
      >
        <polyline points='1 4 1 10 7 10' />
        <polyline points='23 20 23 14 17 14' />
        <path d='M20.49 9A9 9 0 0 0 5.64 5.64L1 10m22 4-4.64 4.36A9 9 0 0 1 3.51 15' />
      </svg>
    ),
    description:
      'Our integrated advisory approach supports clients throughout the entire hospitality lifecycle — from project advisory and end-to-end turnaround to sale-and-leaseback solutions and strategic project recovery.',
    items: [
      'Hospitality Project Advisory',
      'End-to-End Turnaround',
      'Sale & Leaseback Recovery'
    ]
  },
  {
    slug: 'asset-management',
    label: 'Asset Management',
    icon: (
      <svg
        viewBox='0 0 24 24'
        fill='none'
        stroke='currentColor'
        strokeWidth='1.5'
      >
        <path d='M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z' />
        <polyline points='9 12 11 14 15 10' />
      </svg>
    ),
    description:
      'Our hospitality asset management services are built to protect and grow the long-term value of your hotel investment — from lifecycle planning and capital oversight to physical asset reviews and renovation guidance.',
    items: [
      'Capital Expenditure Oversight',
      'Asset Monitoring & Maintenance',
      'Design & Development'
    ]
  }
]

export default function Services () {
  return (
    <section id='services' className={styles.section}>
      <div className={styles.container}>
        <div className={styles.heading}>
          <span className={styles.eyebrow}>What We Do</span>
          <h2>Seven Pillars of Excellence</h2>
          <div className={styles.divider} />
          <p>
            Integrated service pillars designed to take your hospitality asset
            from any stage to peak performance.
          </p>
        </div>

        <div className={styles.grid}>
          {services.map(s => (
            <Link
              href={`/services/${s.slug}`}
              key={s.slug}
              className={`${styles.card} ${s.featured ? styles.featured : ''}`}
            >
              <div className={styles.cardIcon}>{s.icon}</div>
              <h3 className={styles.cardTitle}>{s.label}</h3>
              <p className={styles.cardDesc}>{s.description}</p>
              <ul className={styles.items}>
                {s.items.map(item => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <div className={styles.cardFooter}>
                <div className={styles.footerLine} />
                <span className={styles.more}>
                  Explore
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
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className={styles.cta}>
          <a href='#contact' className={styles.ctaLink}>
            Discuss Your Project
            <svg
              width='16'
              height='16'
              viewBox='0 0 24 24'
              fill='none'
              stroke='currentColor'
              strokeWidth='2'
              strokeLinecap='round'
              strokeLinejoin='round'
            >
              <path d='M5 12h14M12 5l7 7-7 7' />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
