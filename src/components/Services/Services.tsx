import Link from 'next/link'
import styles from './Services.module.scss'

const services = [
  {
    slug: 'operational-efficiency',
    label: 'Operational Efficiency',
    color: 'teal',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>
      </svg>
    ),
    description: 'Operational efficiency assessments, green energy integration, resource workflow optimisation and smart utility solutions.',
    items: ['Efficiency Assessment', 'Green Energy Integration', 'Resource Workflow', 'Smart Utility'],
  },
  {
    slug: 'hospitality-development',
    label: 'Hospitality Development',
    color: 'green',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/>
      </svg>
    ),
    description: 'Full-scale infrastructure restoration, FF&E procurement and revamp, and facility upgrade & expansion services.',
    items: ['Infrastructure Restoration', 'FF&E Procurement & Revamp', 'Facility Upgrade & Expansion'],
  },
  {
    slug: 'setup-equipping-management',
    label: 'Set Up, Equipping & Management',
    color: 'gold',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 20h9M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z"/>
      </svg>
    ),
    description: 'Branding & workforce capacity building, sensor & guest experience design, revenue, PR and marketing execution.',
    items: ['Branding & Workforce Capacity', 'Sensor & Guest Experience', 'Revenue & PR / Marketing'],
  },
  {
    slug: 'corporate-funding-advisory',
    label: 'Corporate Funding & Financial Advisory',
    color: 'navy',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
      </svg>
    ),
    description: 'Institutional funding packages, debt & equity funding provision, and sweat equity funding solutions for hospitality projects.',
    items: ['Institutional Funding / Brokerage', 'Debt & Equity Provision', 'Sweat Equity Funding'],
  },
  {
    slug: 'design-technical-support',
    label: 'Design & Technical Support',
    color: 'teal',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="3"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M4.93 4.93a10 10 0 0 0 0 14.14"/>
      </svg>
    ),
    description: 'Architectural design, MEP & FLS engineering, interior spatial planning, and ELV & smart network designs.',
    items: ['Architectural Design', 'MEP – FLS Engineering', 'Interior Spatial Planning', 'ELV & Smart Networks'],
  },
  {
    slug: 'hospitality-360',
    label: 'Hospitality 360°',
    color: 'gold',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <polyline points="1 4 1 10 7 10"/><polyline points="23 20 23 14 17 14"/>
        <path d="M20.49 9A9 9 0 0 0 5.64 5.64L1 10m22 4-4.64 4.36A9 9 0 0 1 3.51 15"/>
      </svg>
    ),
    description: 'End-to-end hospitality project advisory, project turnaround, and sale & lease-back project recovery solutions.',
    items: ['Hospitality Project Advisory', 'End-to-End Turnaround', 'Sale & Lease Back Recovery'],
  },
]

export default function Services() {
  return (
    <section id="services" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.heading}>
          <span className={styles.eyebrow}>Service Pillars</span>
          <h2>What We Do</h2>
          <div className={styles.divider} />
          <p>
            Six integrated service pillars designed to take your hospitality asset from any
            stage to full performance.
          </p>
        </div>

        <div className={styles.grid}>
          {services.map((s) => (
            <Link href={`/services/${s.slug}`} key={s.slug} className={`${styles.card} ${styles[s.color]}`}>
              <div className={styles.cardIcon}>{s.icon}</div>
              <h3>{s.label}</h3>
              <p>{s.description}</p>
              <ul className={styles.items}>
                {s.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <span className={styles.more}>
                Learn More
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
