import styles from './ProjectFramework.module.scss'

const phases = [
  {
    number: '01',
    title: 'Shell Construction Management',
    description:
      'We oversee structural development, MEP infrastructure, fire protection systems, and quality assurance — establishing a strong and durable foundation for every project.',
    items: [
      'Structural Development',
      'MEP Infrastructure',
      'Fire Protection Systems',
      'Quality Assurance'
    ],
    icon: (
      <svg
        viewBox='0 0 24 24'
        fill='none'
        stroke='currentColor'
        strokeWidth='1.5'
      >
        <path d='M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z' />
        <polyline points='9 22 9 12 15 12 15 22' />
      </svg>
    )
  },
  {
    number: '02',
    title: 'Off-Plan Development',
    description:
      'Concepts are transformed into commercially viable projects through strategic planning, design coordination, procurement planning, financial modelling, and brand integration.',
    items: [
      'Strategic Planning',
      'Design Coordination',
      'Financial Modelling',
      'Brand Integration'
    ],
    icon: (
      <svg
        viewBox='0 0 24 24'
        fill='none'
        stroke='currentColor'
        strokeWidth='1.5'
      >
        <path d='M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z' />
        <path d='M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z' />
      </svg>
    )
  },
  {
    number: '03',
    title: 'Mid-Project Delivery & Coordination',
    description:
      'Interior fit-outs, FF&E installation, hospitality technology, quality inspections, and programme management are carefully coordinated to bring the guest experience to life.',
    items: [
      'Interior Fit-Out',
      'FF&E Installation',
      'Hospitality Technology',
      'Programme Management'
    ],
    icon: (
      <svg
        viewBox='0 0 24 24'
        fill='none'
        stroke='currentColor'
        strokeWidth='1.5'
      >
        <circle cx='12' cy='12' r='3' />
        <path d='M19.07 4.93a10 10 0 0 1 0 14.14M4.93 4.93a10 10 0 0 0 0 14.14' />
        <path d='M22.56 12a10.49 10.49 0 0 0-5-8.94M1.44 12a10.49 10.49 0 0 1 5-8.94' />
      </svg>
    )
  },
  {
    number: '04',
    title: 'Completion & Pre-Opening Services',
    description:
      'The property is prepared for operations through readiness assessments, defect resolution, recruitment support, regulatory compliance, brand audits, and opening coordination.',
    items: [
      'Operational Readiness',
      'Recruitment Support',
      'Brand Audits',
      'Opening Coordination'
    ],
    icon: (
      <svg
        viewBox='0 0 24 24'
        fill='none'
        stroke='currentColor'
        strokeWidth='1.5'
      >
        <path d='M22 11.08V12a10 10 0 1 1-5.93-9.14' />
        <polyline points='22 4 12 14.01 9 11.01' />
      </svg>
    )
  }
]

export default function ProjectFramework () {
  return (
    <section id='framework' className={styles.section}>
      <div className={styles.container}>
        <div className={styles.heading}>
          <span className={styles.eyebrow}>How We Work</span>
          <h2>Project Delivery Framework</h2>
          <div className={styles.divider} />
          <p>
            Every successful hospitality project follows a clear and structured
            path. Our four-phase framework can be applied across any of the
            Seven Service Pillars to ensure consistency, quality, and
            operational readiness.
          </p>
        </div>

        <div className={styles.phases}>
          {phases.map((phase, i) => (
            <div key={phase.number} className={styles.phase}>
              <div className={styles.phaseTop}>
                <div className={styles.iconWrap}>{phase.icon}</div>
                {i < phases.length - 1 && <div className={styles.connector} />}
              </div>
              <span className={styles.phaseNumber}>{phase.number}</span>
              <h3 className={styles.phaseTitle}>{phase.title}</h3>
              <p className={styles.phaseDesc}>{phase.description}</p>
              <ul className={styles.phaseItems}>
                {phase.items.map(item => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className={styles.note}>
          <svg
            viewBox='0 0 24 24'
            fill='none'
            stroke='currentColor'
            strokeWidth='1.5'
          >
            <circle cx='12' cy='12' r='10' />
            <line x1='12' y1='8' x2='12' y2='12' />
            <line x1='12' y1='16' x2='12.01' y2='16' />
          </svg>
          <p>
            These framework phases serve as our guide rail and are tailored to
            the specific requirements of each client engagement — from a single
            pillar to full end-to-end delivery.
          </p>
        </div>
      </div>
    </section>
  )
}
