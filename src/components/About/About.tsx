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
            Cutting-Edge Presentation and Solutions Limited (CEPSL) was
            established with a clear strategic vision to address critical gaps
            within the hospitality value chain and to serve as a growth catalyst
            for Hospitality.
          </p>
          <p>
            The company is positioned as a support investment and execution
            vehicle, providing structured solutions that enhance operational
            efficiency and drive sustainable growth across the industry.
          </p>
          <p>
            Founded on the principle of long-term value creation, we move beyond
            traditional management into strategic asset management, hospitality
            investment support, project recovery, procurement and logistics.
          </p>

          <div className={styles.highlights}>
            <div className={styles.highlight}>
              <svg
                viewBox='0 0 24 24'
                fill='none'
                stroke='currentColor'
                strokeWidth='2'
              >
                <path d='M22 11.08V12a10 10 0 1 1-5.93-9.14' />
                <polyline points='22 4 12 14.01 9 11.01' />
              </svg>
              <span>Strategic Asset Management</span>
            </div>
            <div className={styles.highlight}>
              <svg
                viewBox='0 0 24 24'
                fill='none'
                stroke='currentColor'
                strokeWidth='2'
              >
                <path d='M22 11.08V12a10 10 0 1 1-5.93-9.14' />
                <polyline points='22 4 12 14.01 9 11.01' />
              </svg>
              <span>Hospitality Investment Support</span>
            </div>
            <div className={styles.highlight}>
              <svg
                viewBox='0 0 24 24'
                fill='none'
                stroke='currentColor'
                strokeWidth='2'
              >
                <path d='M22 11.08V12a10 10 0 1 1-5.93-9.14' />
                <polyline points='22 4 12 14.01 9 11.01' />
              </svg>
              <span>Project Recovery &amp; Procurement</span>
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
