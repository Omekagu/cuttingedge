'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import styles from './Navbar.module.scss'

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Framework', href: '#framework' },
  { label: 'Leadership', href: '#leadership' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '#contact' }
]

export default function Navbar () {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      {/* ── Utility bar ── */}
      <div className={styles.topBar}>
        <div className={styles.topInner}>
          <span className={styles.topLeft}>
            &nbsp;·&nbsp; Abuja &amp; Lagos, Nigeria
          </span>
          <div className={styles.topRight}>
            <a href='tel:+2349062230075' className={styles.topLink}>
              <svg
                width='12'
                height='12'
                viewBox='0 0 24 24'
                fill='none'
                stroke='currentColor'
                strokeWidth='2'
              >
                <path d='M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.44 2 2 0 0 1 3.6 1.27h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 8.91a16 16 0 0 0 6.06 6.06l.92-.92a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z' />
              </svg>
              +234 816 921 3188
            </a>
            <div className={styles.topDivider} />
            <a href='mailto:info@cuttingedgeltd.com' className={styles.topLink}>
              <svg
                width='12'
                height='12'
                viewBox='0 0 24 24'
                fill='none'
                stroke='currentColor'
                strokeWidth='2'
              >
                <path d='M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z' />
                <polyline points='22,6 12,13 2,6' />
              </svg>
              info@cuttingedgeltd.com
            </a>
            <div className={styles.topDivider} />
            <div className={styles.topSocial}>
              <a
                href='https://linkedin.com'
                target='_blank'
                rel='noopener noreferrer'
                aria-label='LinkedIn'
              >
                <svg
                  width='12'
                  height='12'
                  viewBox='0 0 24 24'
                  fill='currentColor'
                >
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
                  width='12'
                  height='12'
                  viewBox='0 0 24 24'
                  fill='none'
                  stroke='currentColor'
                  strokeWidth='2'
                >
                  <rect x='2' y='2' width='20' height='20' rx='5' />
                  <path d='M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z' />
                  <line x1='17.5' y1='6.5' x2='17.51' y2='6.5' />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ── Main nav ── */}
      <nav className={styles.navbar}>
        <div className={styles.inner}>
          <Link href='/' className={styles.logo}>
            <Image
              src='/images/logo.png'
              alt='CEPSL'
              width={44}
              height={44}
              priority
            />
            <div className={styles.logoText}>
              <strong>CEPSL</strong>
              <small>Cutting-Edge Presentation &amp; Solutions Ltd</small>
            </div>
          </Link>

          {/* Desktop nav — hidden on mobile */}
          <div className={styles.nav}>
            {navLinks.map(link =>
              link.href.startsWith('/') ? (
                <Link key={link.href} href={link.href} className={styles.navLink}>
                  {link.label}
                </Link>
              ) : (
                <a key={link.href} href={link.href} className={styles.navLink}>
                  {link.label}
                </a>
              )
            )}
            <Link href='/quote' className={styles.cta}>
              Get a Quote
            </Link>
          </div>

          <button
            className={`${styles.burger} ${menuOpen ? styles.active : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label='Toggle menu'
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>

      {/* ── Mobile drawer — direct child of header, avoids backdrop-filter stacking context ── */}
      <div
        className={`${styles.mobileDrawer} ${
          menuOpen ? styles.drawerOpen : ''
        }`}
      >
        {navLinks.map(link =>
          link.href.startsWith('/') ? (
            <Link
              key={link.href}
              href={link.href}
              className={styles.drawerLink}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ) : (
            <a
              key={link.href}
              href={link.href}
              className={styles.drawerLink}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          )
        )}
        <Link
          href='/quote'
          className={styles.drawerCta}
          onClick={() => setMenuOpen(false)}
        >
          Get a Quote
        </Link>
      </div>
    </header>
  )
}
