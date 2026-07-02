'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import styles from './Navbar.module.scss'

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Vision', href: '#vision' },
  { label: 'Services', href: '#services' },
  { label: 'Market', href: '#market' },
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

  return (
    <header className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.inner}>
        <Link href='/' className={styles.logo}>
          <Image
            src='/images/logo.png'
            alt='CEPSL Logo'
            width={52}
            height={52}
          />
          <span className={styles.logoText}>
            <strong>CEPSL</strong>
            <small>Cutting-Edge Presentation & Solutions</small>
          </span>
        </Link>

        <nav className={`${styles.nav} ${menuOpen ? styles.open : ''}`}>
          {navLinks.map(link => (
            <a
              key={link.href}
              href={link.href}
              className={styles.navLink}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href='#contact'
            className={styles.cta}
            onClick={() => setMenuOpen(false)}
          >
            Get in Touch
          </a>
        </nav>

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
    </header>
  )
}
