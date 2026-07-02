import Image from 'next/image'
import Link from 'next/link'
import styles from './Footer.module.scss'

const serviceLinks = [
  { label: 'Operational Efficiency', href: '/services/operational-efficiency' },
  {
    label: 'Hospitality Development',
    href: '/services/hospitality-development'
  },
  {
    label: 'Set Up & Management',
    href: '/services/setup-equipping-management'
  },
  { label: 'Funding & Advisory', href: '/services/corporate-funding-advisory' },
  { label: 'Design & Technical', href: '/services/design-technical-support' },
  { label: 'Hospitality 360°', href: '/services/hospitality-360' }
]

const navLinks = [
  { label: 'About Us', href: '#about' },
  { label: 'Vision & Mission', href: '#vision' },
  { label: 'Core Values', href: '#' },
  { label: 'Market Opportunity', href: '#market' },
  { label: 'Contact', href: '#contact' }
]

export default function Footer () {
  return (
    <footer className={styles.footer}>
      <div className={styles.top}>
        <div className={styles.container}>
          <div className={styles.brand}>
            <div className={styles.logo}>
              <Image
                src='/images/logo.png'
                alt='CEPSL Logo'
                width={60}
                height={60}
              />
              <div>
                <strong>CEPSL</strong>
                <small>
                  Cutting-Edge Presentation
                  <br />
                  &amp; Solutions Ltd
                </small>
              </div>
            </div>
            <p>
              A strategic catalyst for hospitality growth and excellence across
              Nigeria and West Africa. Transforming dormant assets into
              high-performance landmarks.
            </p>
            <address>
              5 Adamu Fika Street, Life-Camp
              <br />
              Abuja, Nigeria
              <br />
              <a href='mailto:info@cuttingedgeltd.com'>
                info@cuttingedgeltd.com
              </a>
            </address>
          </div>

          <div className={styles.links}>
            <h4>Our Services</h4>
            <ul>
              {serviceLinks.map(l => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.links}>
            <h4>Company</h4>
            <ul>
              {navLinks.map(l => (
                <li key={l.label}>
                  <a href={l.href}>{l.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.contact}>
            <h4>Get In Touch</h4>
            <div className={styles.contactItem}>
              <strong>Paul Umoh</strong>
              <a href='tel:+2348033075414'>+234 803 307 5414</a>
            </div>
            <div className={styles.contactItem}>
              <strong>Rudi Janse Van Rensburg</strong>
              <a href='tel:+2349062230075'>+234 906 223 0075</a>
            </div>
            <a
              href='https://www.cuttingedgeltd.com'
              target='_blank'
              rel='noopener noreferrer'
              className={styles.website}
            >
              www.cuttingedgeltd.com
            </a>
          </div>
        </div>
      </div>

      <div className={styles.bottom}>
        <div className={styles.container}>
          <p>
            &copy; {new Date().getFullYear()} Cutting-Edge Presentation and
            Solutions Ltd (CEPSL). RC: 8358277. All rights reserved.
          </p>
          <p>Nigeria&apos;s Strategic Hospitality Growth Catalyst</p>
        </div>
      </div>
    </footer>
  )
}
