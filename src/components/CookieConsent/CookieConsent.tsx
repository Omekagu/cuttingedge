'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import styles from './CookieConsent.module.scss'

const STORAGE_KEY = 'cepsl_cookie_consent'

export default function CookieConsent () {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (!stored) setVisible(true)
  }, [])

  function accept () {
    localStorage.setItem(STORAGE_KEY, 'accepted')
    setVisible(false)
  }

  function decline () {
    localStorage.setItem(STORAGE_KEY, 'declined')
    setVisible(false)
  }

  if (!visible) return null

  return (
    <>
      <div className={styles.backdrop} aria-hidden='true' />
      <div className={styles.banner} role='dialog' aria-label='Cookie consent'>
        <div className={styles.inner}>
          <div className={styles.text}>
            <strong>Privacy Policies</strong>
            <p>
              CEPSL uses cookies to enhance your browsing experience and analyse
              site traffic, in compliance with Nigeria&apos;s Data Protection
              Regulation (NDPR) and the EU GDPR. By clicking &ldquo;Accept
              All&rdquo; you consent to our use of cookies.{' '}
              <Link href='/cookie-policy' className={styles.policyLink}>
                Cookie Policy
              </Link>
              {' ·  '}
              <Link href='/terms' className={styles.policyLink}>
                Terms &amp; Conditions
              </Link>
            </p>
          </div>
          <div className={styles.actions}>
            <button className={styles.btnDecline} onClick={decline}>
              Decline
            </button>
            <button className={styles.btnAccept} onClick={accept}>
              Accept All
            </button>
          </div>
        </div>
      </div>
    </>
  )
}
