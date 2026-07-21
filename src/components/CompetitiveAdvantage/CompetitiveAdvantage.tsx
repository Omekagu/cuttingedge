import styles from './CompetitiveAdvantage.module.scss'

const advantages = [
  {
    title: 'Integrated Service Offering',
    description:
      'Our strength lies in integrating strategic advisory, technical expertise, and operational excellence into a single, seamless service — rather than delivering isolated solutions.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
      </svg>
    ),
  },
  {
    title: 'Trusted Partnership Model',
    description:
      'We work alongside our clients as trusted partners — not just service providers — managing every stage of the journey with professionalism, transparency, and accountability.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>
        <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>
      </svg>
    ),
  },
  {
    title: 'Structured Methodology',
    description:
      'Our six pillars of expertise, combined with a four-phase project delivery framework, help clients reduce risks, optimise investments, and develop assets built for sustainable success.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>
      </svg>
    ),
  },
]

const commitments = [
  {
    title: 'Quality & Innovation',
    text: 'Every project reflects our dedication to quality, innovation, and delivering hospitality destinations built for performance.',
    color: 'gold',
  },
  {
    title: 'Collaboration & Excellence',
    text: 'We approach every engagement as a collaborative partner — focused on precision, accountability, and long-term client success.',
    color: 'teal',
  },
  {
    title: 'Positioned for Growth',
    text: 'Whether a new development or complete hospitality solution, we create assets designed for growth and positioned for lasting success.',
    color: 'green',
  },
]

export default function CompetitiveAdvantage() {
  return (
    <>
      <section className={styles.section}>
        <div className={styles.container}>
          <div className={styles.heading}>
            <span className={styles.eyebrow}>Why Choose CEPSL</span>
            <h2>Competitive Advantage</h2>
            <div className={styles.divider} />
          </div>

          <div className={styles.grid}>
            {advantages.map((a) => (
              <div key={a.title} className={styles.card}>
                <div className={styles.icon}>{a.icon}</div>
                <h3>{a.title}</h3>
                <p>{a.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.commitment}>
        <div className={styles.container}>
          <div className={`${styles.heading} ${styles.light}`}>
            <span className={styles.eyebrow}>Our Pledge</span>
            <h2>Stakeholder Commitment</h2>
            <div className={`${styles.divider} ${styles.light}`} />
          </div>

          <div className={styles.pillars}>
            {commitments.map((c) => (
              <div key={c.title} className={`${styles.pillar} ${styles[c.color]}`}>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
