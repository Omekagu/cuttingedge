import Image from 'next/image'
import styles from './Hero.module.scss'

export default function Hero () {
  return (
    <section className={styles.hero}>
      <div className={styles.bg}>
        <Image
          src='/images/hero-bg.jpeg'
          alt='Modern hospitality building'
          fill
          priority
          quality={90}
          style={{ objectFit: 'cover', objectPosition: 'center' }}
        />
      </div>
      <div className={styles.overlay} />

      <div className={styles.content}>
        <div className={styles.main}>
          <span className={styles.badge}>
            Nigeria&apos;s Hospitality Catalyst &nbsp;·&nbsp;
          </span>

          <h1 className={styles.title}>
            Redefining Hospitality
            <span className={styles.titleGold}>Across Nigeria</span>
          </h1>

          <p className={styles.tagline}>
            Strategic advisory, asset management, and end-to-end project
            solutions — transforming dormant properties into high-performance
            landmarks.
          </p>

          <div className={styles.actions}>
            <a href='#services' className={styles.btnPrimary}>
              Our Services
              <svg
                width='16'
                height='16'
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
            <a href='#contact' className={styles.btnOutline}>
              Get In Touch
            </a>
          </div>
        </div>

        <a href='#about' className={styles.scroll} aria-label='Scroll to about'>
          <span>Scroll</span>
          <svg
            width='20'
            height='20'
            viewBox='0 0 24 24'
            fill='none'
            stroke='currentColor'
            strokeWidth='1.5'
            strokeLinecap='round'
            strokeLinejoin='round'
          >
            <polyline points='6 9 12 15 18 9' />
          </svg>
        </a>
      </div>

      <div className={styles.statsBar}>
        <div className={styles.statItem}>
          <strong>100+</strong>
          <span>Years Combined Experience</span>
        </div>
        <div className={styles.statDivider} />
        <div className={styles.statItem}>
          <strong>6</strong>
          <span>Integrated Service Pillars</span>
        </div>
        <div className={styles.statDivider} />
        <div className={styles.statItem}>
          <strong>1,338+</strong>
          <span>Hotel Projects in Pipeline</span>
        </div>
        <div className={styles.statDivider} />
        <div className={styles.statItem}>
          <strong>Abuja &amp; Lagos</strong>
          <span>Active Offices in Nigeria</span>
        </div>
      </div>
    </section>
  )
}
