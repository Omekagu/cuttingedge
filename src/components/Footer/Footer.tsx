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
    label: 'Set Up and Equipping',
    href: '/services/setup-equipping-management'
  },
  { label: 'Funding & Advisory', href: '/services/corporate-funding-advisory' },
  { label: 'Design & Technical', href: '/services/design-technical-support' },
  { label: 'Hospitality 360° Suite', href: '/services/hospitality-360' },
  { label: 'Asset Management', href: '/services/asset-management' }
]

const navLinks = [
  { label: 'About Us', href: '#about' },
  { label: 'Vision & Mission', href: '#vision' },
  { label: 'Core Values', href: '#values' },
  { label: 'Market Opportunity', href: '#market' },
  { label: 'Blog & Insights', href: '/blog' },
  { label: 'Contact', href: '#contact' }
]

export default function Footer () {
  return (
    <footer className={styles.footer}>
      {/* ── Main columns ── */}
      <div className={styles.top}>
        <div className={styles.container}>
          {/* Brand */}
          <div className={styles.brand}>
            <div className={styles.logo}>
              <Image
                src='/images/logo.png'
                alt='CEPSL Logo'
                width={56}
                height={56}
              />
              <div>
                <strong>CEPSL</strong>
                <small>
                  Cutting-Edge Presentation
                  <br />
                  &amp; Solutions Ltd.
                </small>
              </div>
            </div>
            <p>
              A strategic catalyst for hospitality growth and excellence across
              Nigeria and West Africa. Transforming dormant assets into
              high-performance landmarks.
            </p>

            {/* Social */}
            <div className={styles.social}>
              <a
                href='https://linkedin.com'
                target='_blank'
                rel='noopener noreferrer'
                aria-label='LinkedIn'
              >
                <svg viewBox='0 0 24 24' fill='currentColor'>
                  <path d='M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z' />
                  <rect x='2' y='9' width='4' height='12' />
                  <circle cx='4' cy='4' r='2' />
                </svg>
              </a>
              <a
                href='https://instagram.com'
                target='_blank'
                rel='noopener noreferrer'
                aria-label='Instagram'
              >
                <svg
                  viewBox='0 0 24 24'
                  fill='none'
                  stroke='currentColor'
                  strokeWidth='1.8'
                >
                  <rect x='2' y='2' width='20' height='20' rx='5' />
                  <path d='M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z' />
                  <line x1='17.5' y1='6.5' x2='17.51' y2='6.5' />
                </svg>
              </a>
              <a
                href='https://twitter.com'
                target='_blank'
                rel='noopener noreferrer'
                aria-label='X / Twitter'
              >
                <svg viewBox='0 0 24 24' fill='currentColor'>
                  <path d='M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z' />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className={styles.links}>
            <h4>Company</h4>
            <ul>
              {navLinks.map(l => (
                <li key={l.label}>
                  {l.href.startsWith('/') ? (
                    <Link href={l.href}>{l.label}</Link>
                  ) : (
                    <a href={l.href}>{l.label}</a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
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

          {/* Contact */}
          <div className={styles.contact}>
            <h4>Get In Touch</h4>

            <div className={styles.contactRow}>
              <svg
                viewBox='0 0 24 24'
                fill='none'
                stroke='currentColor'
                strokeWidth='1.5'
              >
                <path d='M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.44 2 2 0 0 1 3.6 1.27h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.91a16 16 0 0 0 6.06 6.06l.92-.92a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z' />
              </svg>
              <div>
                <a href='mailto:tola@cuttingedgeltd.com'>
                  tola@cuttingedgeltd.com
                </a>
                <span>Tola Osunkiyesi</span>
              </div>
            </div>

            <div className={styles.contactRow}>
              <svg
                viewBox='0 0 24 24'
                fill='none'
                stroke='currentColor'
                strokeWidth='1.5'
              >
                <path d='M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.44 2 2 0 0 1 3.6 1.27h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.91a16 16 0 0 0 6.06 6.06l.92-.92a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z' />
              </svg>
              <div>
                <a href='tel:+2348169213188'>+234 816 921 3188</a>
                <a href='mailto:belinda@cuttingedgeltd.com'>
                  belinda@cuttingedgeltd.com
                </a>
                <span>Belinda Okorigbo</span>
              </div>
            </div>

            <div className={styles.contactRow}>
              <svg
                viewBox='0 0 24 24'
                fill='none'
                stroke='currentColor'
                strokeWidth='1.5'
              >
                <path d='M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z' />
                <polyline points='22,6 12,13 2,6' />
              </svg>
              <div>
                <a href='mailto:info@cuttingedgeltd.com'>
                  info@cuttingedgeltd.com
                </a>
              </div>
            </div>

            <div className={styles.contactRow}>
              <svg
                viewBox='0 0 24 24'
                fill='none'
                stroke='currentColor'
                strokeWidth='1.5'
              >
                <path d='M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z' />
                <circle cx='12' cy='10' r='3' />
              </svg>
              <div>
                <span>Head Office: 5 Adamu Fika Street, Life-Camp</span>
                <span>Abuja, Nigeria</span>
              </div>
            </div>

            <div className={styles.contactRow}>
              <svg
                viewBox='0 0 24 24'
                fill='none'
                stroke='currentColor'
                strokeWidth='1.5'
              >
                <path d='M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z' />
                <circle cx='12' cy='10' r='3' />
              </svg>
              <div>
                <span>
                  Lagos Office: PLOT 2, PRINCE BODE ADEBOWALE CRESCENT, LEKKI
                  PHASE 1, ETI-OSA, LAGOS STATE
                </span>
                <span>Lagos, Nigeria</span>
              </div>
            </div>

            <a href='#contact' className={styles.getInTouch}>
              Get in Touch
            </a>
          </div>
        </div>
      </div>

      {/* ── Newsletter strip ── */}
      <div className={styles.newsletter}>
        <div className={styles.container}>
          <div className={styles.newsletterText}>
            <h3>Nigeria Hospitality Intelligence</h3>
            <p>
              Market insights on hotel investment, development and trends across
              West Africa.
            </p>
          </div>
          <form className={styles.newsletterForm} action='#'>
            <input
              type='email'
              placeholder='your@email.com'
              aria-label='Email address'
            />
            <button type='submit'>Subscribe</button>
          </form>
        </div>
      </div>

      {/* ── Copyright bar ── */}
      <div className={styles.bottom}>
        <div className={styles.container}>
          <p>
            &copy; {new Date().getFullYear()} Cutting-Edge Presentation &amp;
            Solutions Ltd. (CEPSL). All rights reserved.
          </p>
          <a href='#' className={styles.scrollTop} aria-label='Back to top'>
            <svg
              width='14'
              height='14'
              viewBox='0 0 24 24'
              fill='none'
              stroke='currentColor'
              strokeWidth='2.5'
              strokeLinecap='round'
              strokeLinejoin='round'
            >
              <polyline points='18 15 12 9 6 15' />
            </svg>
          </a>
          <div className={styles.legalLinks}>
            <Link href='/terms'>Terms &amp; Conditions</Link>
            <span>·</span>
            <Link href='/cookie-policy'>Cookie Policy</Link>
            <span>·</span>
            <Link href='/quote'>Get a Quote</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
