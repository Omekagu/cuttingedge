import styles from './CoreValues.module.scss'

const values = [
  {
    number: '01',
    title: 'Integrity & Accountability',
    description: 'Building trust through transparent and ethical business practices in every engagement.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      </svg>
    ),
  },
  {
    number: '02',
    title: 'Professional Excellence',
    description: 'Delivering world-class standards in every project we undertake across the continent.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
      </svg>
    ),
  },
  {
    number: '03',
    title: 'Efficient Execution',
    description: 'Prioritising efficiency and precision to meet market demands and project timelines.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
      </svg>
    ),
  },
  {
    number: '04',
    title: 'Strategic Partnerships',
    description: 'Collaborating with global brands and local champions to drive lasting success.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
        <circle cx="9" cy="7" r="4"/>
        <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>
      </svg>
    ),
  },
  {
    number: '05',
    title: 'Long-Term Value',
    description: 'Focusing on sustainable growth and enduring socio-economic impact over short-term gains.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <line x1="12" y1="1" x2="12" y2="23"/>
        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
      </svg>
    ),
  },
]

export default function CoreValues () {
  return (
    <section id="values" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.heading}>
          <span className={styles.eyebrow}>What Drives Us</span>
          <h2>Core Values</h2>
          <div className={styles.divider} />
          <p>The principles that guide every decision and define how we deliver value to clients and communities.</p>
        </div>

        <div className={styles.grid}>
          {values.map((v) => (
            <div key={v.number} className={styles.card}>
              <span className={styles.ghostNumber}>{v.number}</span>
              <div className={styles.cardTop}>
                <div className={styles.icon}>{v.icon}</div>
                <span className={styles.number}>{v.number}</span>
              </div>
              <h3 className={styles.cardTitle}>{v.title}</h3>
              <p className={styles.cardDesc}>{v.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
