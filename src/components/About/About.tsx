import Image from 'next/image'
import styles from './About.module.scss'

export default function About () {
  return (
    <section id='about' className={styles.about}>
      <div className={styles.container}>
        <div className={styles.imageWrap}>
          <Image
            src='/images/building.jpeg'
            alt='Modern hospitality building'
            fill
            style={{ objectFit: 'cover', objectPosition: 'center' }}
          />
          <div className={styles.badge}>
            <span>WHO WE ARE</span>
          </div>
        </div>

        <div className={styles.content}>
          <p className={styles.eyebrow}>About CEPSL</p>
          <h2>The Bridge Between Vision &amp; Reality</h2>
          <div className={styles.divider} />

          <p>
            At CEPSL, we are a hospitality solutions company dedicated to helping
            investors, developers, hotel owners, and hospitality brands transform
            ideas into commercially successful and operationally efficient
            hospitality assets.
          </p>
          <p>
            From concept development to grand opening, we provide end-to-end
            advisory, development, technical, and project delivery solutions that
            maximise investment returns, reduce project risks, and create
            exceptional guest experiences.
          </p>
          <p>
            Our collaborative approach ensures that every project is delivered
            with precision, accountability, and a clear focus on long-term
            performance — from blueprint to grand opening.
          </p>

          <div className={styles.highlights}>
            <div className={styles.highlight}>
              <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2'>
                <path d='M22 11.08V12a10 10 0 1 1-5.93-9.14' />
                <polyline points='22 4 12 14.01 9 11.01' />
              </svg>
              <span>End-to-End Project Delivery</span>
            </div>
            <div className={styles.highlight}>
              <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2'>
                <path d='M22 11.08V12a10 10 0 1 1-5.93-9.14' />
                <polyline points='22 4 12 14.01 9 11.01' />
              </svg>
              <span>Investment Return Optimisation</span>
            </div>
            <div className={styles.highlight}>
              <svg viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2'>
                <path d='M22 11.08V12a10 10 0 1 1-5.93-9.14' />
                <polyline points='22 4 12 14.01 9 11.01' />
              </svg>
              <span>International Hospitality Standards</span>
            </div>
          </div>

          <a href='#services' className={styles.cta}>
            View Our Services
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
        </div>
      </div>
    </section>
  )
}
