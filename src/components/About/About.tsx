import Image from 'next/image'
import styles from './About.module.scss'

export default function About () {
  return (
    <section id='about' className={styles.about}>
      <div className={styles.container}>
        <div className={styles.imageWrap}>
          <Image
            src='/images/analytics.jpeg'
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
          <h4 style={{ fontWeight: 'bold', fontStyle: 'italic' }}>
            Building Value Across the Hospitality Lifecycle
          </h4>
          <div className={styles.divider} />
          <br />
          <p>
            At CEPSL, we believe that successful hospitality projects are built
            on more than quality construction—they are the result of strategic
            planning, technical expertise, operational excellence, and seamless
            execution.
          </p>
          <p>
            We are a hospitality solutions company dedicated to creating
            value-driven hospitality assets for investors, developers, hotel
            owners, and brands alignment. We combine strategic planning,
            technical expertise, and disciplined execution to transform concepts
            into commercially strong, operationally efficient, and
            investment-ready properties to perform from day one.
          </p>
          <p>
            From concept to completion, we deliver end-to-end advisory,
            development, and project delivery solutions that reduce risk,
            enhance returns, and ensure every asset is positioned for long-term
            performance. Through our integrated hospitality pillars, we support
            the full lifecycle of each project with precision, accountability,
            and a clear focus on long-term performance.
          </p>
          <h4>Integrated Hospitality Solutions</h4>
          {/* <br /> */}
          <p>
            CEPSL delivers a comprehensive range of hospitality services through
            seven integrated pillars that support every stage of the hospitality
            lifecycle. This holistic approach enables us to provide clients with
            tailored solutions that address both the technical and operational
            requirements of hospitality development while ensuring projects are
            commercially viable and built for sustainable success.
          </p>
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
