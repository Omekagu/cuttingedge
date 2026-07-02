import Image from 'next/image'
import styles from './Hero.module.scss'

export default function Hero () {
  return (
    <section className={styles.hero}>
      <div className={styles.bg}>
        <Image
          src='/images/hero-bg.jpeg'
          alt='Modern glass buildings'
          fill
          priority
          quality={90}
          style={{ objectFit: 'cover', objectPosition: 'center' }}
        />
      </div>
      <div className={styles.overlay} />

      <div className={styles.content}>
        <span className={styles.badge}>RC: 8358277 &nbsp;|&nbsp; Nigeria</span>

        <h1 className={styles.title}>
          <span className={styles.accent}>CEPSL</span>
          <br />
          Cutting Edge Presentation
          <br />& Solutions Ltd
        </h1>

        <p className={styles.tagline}>
          A Strategic Catalyst for Hospitality Growth &amp; Excellence
        </p>

        <div className={styles.actions}>
          <a href='#services' className={styles.btnPrimary}>
            Explore Our Services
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
            Contact Us
          </a>
        </div>

        <div className={styles.stats}>
          <div className={styles.stat}>
            <strong>100+</strong>
            <span>
              Years Combined
              <br />
              Experience
            </span>
          </div>
        </div>
      </div>

      <a href='#about' className={styles.scroll} aria-label='Scroll down'>
        <svg
          width='20'
          height='20'
          viewBox='0 0 24 24'
          fill='none'
          stroke='currentColor'
          strokeWidth='2'
          strokeLinecap='round'
          strokeLinejoin='round'
        >
          <path d='M12 5v14M5 12l7 7 7-7' />
        </svg>
      </a>
    </section>
  )
}
