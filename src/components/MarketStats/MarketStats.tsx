import Image from 'next/image'
import styles from './MarketStats.module.scss'

const stats = [
  // { value: '1,338+', label: 'Hotel Projects (18 Hotels)', sub: 'in CEPSL pipeline targeting Nigeria' },
  // {
  //   value: '6,000+',
  //   label: 'Branded Hotel Keys',
  //   sub: 'stalled due to funding gaps in Nigeria'
  // }
  { value: '100+', label: 'Years Combined', sub: 'management team experience' }
  // {
  //   value: '₦∞',
  //   label: 'Locked Value',
  //   sub: 'in distressed hospitality assets awaiting recovery'
  // }
]

export default function MarketStats () {
  return (
    <section id='market' className={styles.section}>
      <div className={styles.bg}>
        <Image
          src='/images/analytics.jpeg'
          alt='Market analytics'
          fill
          style={{ objectFit: 'cover' }}
        />
      </div>
      <div className={styles.overlay} />

      <div className={styles.container}>
        <div className={styles.heading}>
          <span className={styles.eyebrow}>Market Opportunity</span>
          <h2>The Time Is Now</h2>
          <div className={styles.divider} />
          <p>
            Nigeria's hospitality sector is one of Africa's most resilient
            investment frontiers, with enormous potential for those ready to
            act. CEPSL is positioned at the centre of this growth.
          </p>
        </div>

        <div className={styles.statsGrid}>
          {stats.map(s => (
            <div key={s.value} className={styles.statCard}>
              <strong>{s.value}</strong>
              <span className={styles.label}>{s.label}</span>
              <p>{s.sub}</p>
            </div>
          ))}
        </div>

        <div className={styles.insight}>
          <div className={styles.insightIcon}>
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
          </div>
          <p>
            <strong>The Opportunity Gap:</strong> Across Nigeria, a critical
            mass of "Locked Value" exists in over 1,338 uncompleted hotel
            structures currently yielding zero ROI. CEPSL's Asset Recovery &amp;
            Project Completion model transforms stagnant concrete into
            dividend-yielding entities through professional intervention and
            strategic partnerships.
          </p>
        </div>
      </div>
    </section>
  )
}
