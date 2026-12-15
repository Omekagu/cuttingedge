import styles from './VisionMission.module.scss'

export default function VisionMission () {
  return (
    <section id='vision' className={styles.section}>
      <div className={styles.container}>
        <div className={styles.heading}>
          {/* <span className={styles.eyebrow}>Our Purpose</span> */}
          <h2>Vision &amp; Mission</h2>
          <div className={styles.divider} />
        </div>

        <div className={styles.cards}>
          <div className={`${styles.card} ${styles.vision}`}>
            <div className={styles.icon}>
              <svg
                viewBox='0 0 24 24'
                fill='none'
                stroke='currentColor'
                strokeWidth='1.5'
              >
                <circle cx='12' cy='12' r='3' />
                <path d='M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z' />
              </svg>
            </div>
            <h3>Our Vision</h3>
            <p>
              To become Africa's leading hospitality and business solutions
              platform, driving sustainable growth and operational excellence
              across the continental ecosystem.
            </p>
          </div>

          <div className={`${styles.card} ${styles.mission}`}>
            <div className={styles.icon}>
              <svg
                viewBox='0 0 24 24'
                fill='none'
                stroke='currentColor'
                strokeWidth='1.5'
              >
                <path d='M12 2L2 7l10 5 10-5-10-5z' />
                <path d='M2 17l10 5 10-5' />
                <path d='M2 12l10 5 10-5' />
              </svg>
            </div>
            <h3>Our Mission</h3>
            <p>
              To providing innovative, end-to-end solutions that enable hotel
              owners and investors to develop, finance, and scale hospitality
              assets efficiently and profitably.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
