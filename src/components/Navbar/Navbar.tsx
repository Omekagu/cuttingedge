'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import styles from './Navbar.module.scss'

const navLinks = [
  { label: 'Home', href: '/' },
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
            {/* GM – Belinda Okorigbo */}
            <a href='tel:+2348169213188' className={styles.topLink}>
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
              GM: +234 816 921 3188
            </a>
            <div className={styles.topDivider} />
            {/* MD – update href + label once number confirmed */}`
            <a href='https://wa.me/+2349070071519' className={styles.topLink}>
              <svg
                width='12'
                height='12'
                viewBox='0 0 24 24'
                fill='currentColor'
                xmlns='http://www.w3.org/2000/svg'
              >
                <path d='M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .17 5.33.17 11.89c0 2.1.55 4.15 1.6 5.96L0 24l6.32-1.66a11.86 11.86 0 0 0 5.74 1.47h.01c6.56 0 11.89-5.33 11.89-11.89 0-3.17-1.23-6.15-3.44-8.44ZM12.07 21.8h-.01a9.88 9.88 0 0 1-5.03-1.38l-.36-.21-3.75.98 1-3.65-.24-.38a9.86 9.86 0 0 1-1.52-5.28C2.17 6.44 6.62 2 12.06 2c2.64 0 5.12 1.03 6.98 2.89a9.8 9.8 0 0 1 2.9 6.99c0 5.44-4.43 9.92-9.87 9.92Zm5.43-7.38c-.3-.15-1.78-.88-2.06-.98-.28-.1-.48-.15-.68.15-.2.3-.78.98-.95 1.18-.18.2-.35.23-.65.08-.3-.15-1.26-.46-2.4-1.47-.89-.79-1.49-1.77-1.66-2.07-.18-.3-.02-.46.13-.61.13-.13.3-.35.45-.53.15-.18.2-.3.3-.5.1-.2.05-.38-.03-.53-.08-.15-.68-1.63-.93-2.23-.25-.6-.5-.5-.68-.51h-.58c-.2 0-.53.08-.8.38-.28.3-1.05 1.03-1.05 2.5s1.08 2.88 1.23 3.08c.15.2 2.12 3.24 5.14 4.54.72.31 1.29.5 1.73.64.73.23 1.39.2 1.92.12.58-.09 1.78-.73 2.03-1.43.25-.7.25-1.3.18-1.43-.08-.13-.28-.2-.58-.35Z' />
              </svg>
              MD: +234 907 007 1519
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
                href='https://www.linkedin.com/company/cutting-edge-presentation-solutions-ltd/about/?viewAsMember=true'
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
                href='c:\Users\Bon Hotels\AppData\Local\Packages\5319275A.WhatsAppDesktop_cv1g1gvanyjgm\LocalState\sessions\D22DD3A30005B3B8599100053CAD56FA3D0E6333\transfers\2026-50\WhatsApp Image 2026-12-15 at 2.21.19 PM.jpeg'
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
              width={52}
              height={52}
              priority
            />
            <div className={styles.logoText}>
              <strong>CEPSL</strong>
              <small>Cutting-Edge Presentation &amp; Solutions Ltd.</small>
            </div>
          </Link>

          {/* Desktop nav — hidden on mobile */}
          <div className={styles.nav}>
            {navLinks.map(link =>
              link.href.startsWith('/') ? (
                <Link
                  key={link.href}
                  href={link.href}
                  className={styles.navLink}
                >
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
