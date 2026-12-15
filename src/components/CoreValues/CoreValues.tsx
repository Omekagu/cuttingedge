import styles from './CoreValues.module.scss'

const values = [
  {
    number: '01',
    title: 'For investors',
    description:
      'Providing the structure, insight, discipline, and a clear path to value.',
    icon: (
      <svg
        viewBox='0 0 24 24'
        fill='none'
        stroke='currentColor'
        strokeWidth='1.5'
      >
        <path d='M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z' />
      </svg>
    )
  },
  {
    number: '02',
    title: 'For developers',
    description:
      'We deliver the technical and commercial expertise needed to move seamlessly from concept to completion.',
    icon: (
      <svg
        viewBox='0 0 24 24'
        fill='none'
        stroke='currentColor'
        strokeWidth='1.5'
      >
        <polygon points='12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2' />
      </svg>
    )
  },
  {
    number: '03',
    title: 'For property owners',
    description: 'We unlock the full hidden value of existing assets.',
    icon: (
      <svg
        viewBox='0 0 24 24'
        fill='none'
        stroke='currentColor'
        strokeWidth='1.5'
      >
        <polyline points='22 12 18 12 15 21 9 3 6 12 2 12' />
      </svg>
    )
  },
  {
    number: '04',
    title: 'For operators',
    description:
      'We drive efficiency, elevate guest experience, and strengthen long-term performance.',
    icon: (
      <svg
        viewBox='0 0 24 24'
        fill='none'
        stroke='currentColor'
        strokeWidth='1.5'
      >
        <path d='M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2' />
        <circle cx='9' cy='7' r='4' />
        <path d='M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75' />
      </svg>
    )
  },
  {
    number: '05',
    title: 'For hotel brands',
    description:
      'We ensure seamless brand alignment, market positioning, and operational compliance to help your flag thrive across Nigeria.',
    icon: (
      <svg
        viewBox='0 0 24 24'
        fill='none'
        stroke='currentColor'
        strokeWidth='1.5'
      >
        <path d='M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z' />
        <line x1='4' y1='22' x2='4' y2='15' />
      </svg>
    )
  }
]

export default function CoreValues () {
  return (
    <section id='values' className={styles.section}>
      <div className={styles.container}>
        <div className={styles.heading}>
          <span className={styles.eyebrow}>What Drives Us</span>
          <h2>Our Core Values</h2>
          <div className={styles.divider} />
          <p>
            CEPSL is a value-creation partner to the hospitality sector. We help
            clients make better decisions, execute with greater precision, and
            deliver projects and assets that are commercially stronger,
            operationally efficient, and built for long-term performance.
          </p>
        </div>

        <div className={styles.grid}>
          {values.map(v => (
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

        <br />
        <br />
        <div className={styles.heading}>
          <h2>Our Commitment</h2>
          <div className={styles.divider} />
          <p>
            At CEPSL, we are committed to transforming hospitality visions into
            high performing assets. Every project we undertake reflects our
            dedication to quality, innovation, collaboration, and excellence.
            Whether supporting a new development, enhancing an existing
            property, or delivering a complete hospitality solution, our focus
            remains the same to create hospitality destinations that are built
            for performance, designed for growth, and positioned for lasting
            success.
          </p>
        </div>
      </div>
    </section>
  )
}
