import styles from './CompetitiveAdvantage.module.scss'

const advantages = [
  {
    title: 'Hybrid Business Model',
    description:
      'Experienced partners delivering seamless remote and in-person meeting coordination at every stage of the project lifecycle.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>
      </svg>
    ),
  },
  {
    title: 'Local Execution',
    description:
      'Strong presence in Abuja and Lagos ensures we understand the nuances of the Nigerian market and are fully on the ground.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
      </svg>
    ),
  },
  {
    title: 'Data-Driven Experience',
    description:
      'Leveraging market intelligence and 100+ years of combined experience to ensure every project is "bankable" and execution-ready.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>
      </svg>
    ),
  },
]

const commitments = [
  {
    title: 'Economic Impact',
    text: 'Creating employment and empowerment in host communities.',
    color: 'gold',
  },
  {
    title: 'Local Content',
    text: 'Prioritizing local artisans and suppliers within our procurement strategy.',
    color: 'teal',
  },
  {
    title: 'Sustainability',
    text: 'Ensuring project execution leads to long-term socio-economic impact.',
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
