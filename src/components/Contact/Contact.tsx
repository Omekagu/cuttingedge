'use client'

import { useState } from 'react'
import Link from 'next/link'
import styles from './Contact.module.scss'

const executives = [
  {
    initials: 'TO',
    name: 'Tola Osunkiyesi',
    role: 'Managing Director',
    phone: '+234 0802 *** ****',
    href: '',
    hrefMail: 'mailto:tola@cuttingedgeltd.com',
    mail: 'tola@cuttingedgeltd.com'
  },
  {
    initials: 'BO',
    name: 'Belinda Okorigbo',
    role: 'General Manager',
    phone: '+234 816 921 3188',
    href: 'tel:+234 816 921 3188',
    hrefMail: 'mailto:belinda@cuttingedgeltd.com',
    mail: 'belinda@cuttingedgeltd.com'
  }
]

const serviceOptions = [
  'Operational Efficiency',
  'Hospitality Development',
  'Set Up, Equipping & Management',
  'Corporate Funding & Advisory',
  'Design & Technical Support',
  'Hospitality 360° Suite',
  'Asset Management',
  'General Enquiry'
]

export default function Contact () {
  const [form, setForm] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  })

  function handleChange (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  function handleSubmit (e: React.FormEvent) {
    e.preventDefault()
    const body = [
      `Name: ${form.name}`,
      form.company ? `Company: ${form.company}` : '',
      `Email: ${form.email}`,
      form.phone ? `Phone: ${form.phone}` : '',
      form.service ? `Service: ${form.service}` : '',
      '',
      `Message:\n${form.message}`
    ]
      .filter(Boolean)
      .join('\n')

    window.location.href = `mailto:info@cuttingedgeltd.com?subject=Enquiry from ${encodeURIComponent(
      form.name
    )}&body=${encodeURIComponent(body)}`
  }

  return (
    <section id='contact' className={styles.section}>
      {/* ── Info strip ── */}
      <div className={styles.infoStrip}>
        <div className={styles.stripInner}>
          <div className={styles.stripItem}>
            <div className={styles.stripIcon}>
              <svg
                viewBox='0 0 24 24'
                fill='none'
                stroke='currentColor'
                strokeWidth='1.5'
              >
                <path d='M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z' />
                <circle cx='12' cy='10' r='3' />
              </svg>
            </div>
            <div>
              <strong>Head Office</strong>
              <span>5 Adamu Fika Street, Life-Camp, Abuja</span>
            </div>
          </div>

          <div className={styles.stripDivider} />

          <div className={styles.stripItem}>
            <div className={styles.stripIcon}>
              <svg
                viewBox='0 0 24 24'
                fill='none'
                stroke='currentColor'
                strokeWidth='1.5'
              >
                <path d='M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.44 2 2 0 0 1 3.6 1.27h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.91a16 16 0 0 0 6.06 6.06l.92-.92a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z' />
              </svg>
            </div>
            <div>
              <strong>Phone / WhatsApp</strong>
              <a href='tel:+2348169213188'>+234 816 921 3188</a>
            </div>
          </div>

          <div className={styles.stripDivider} />

          <div className={styles.stripItem}>
            <div className={styles.stripIcon}>
              <svg
                viewBox='0 0 24 24'
                fill='none'
                stroke='currentColor'
                strokeWidth='1.5'
              >
                <path d='M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z' />
                <polyline points='22,6 12,13 2,6' />
              </svg>
            </div>
            <div>
              <strong>Email</strong>
              <a href='mailto:info@cuttingedgeltd.com'>
                info@cuttingedgeltd.com
              </a>
            </div>
          </div>

          <div className={styles.stripDivider} />

          <div className={styles.stripItem}>
            <div className={styles.stripIcon}>
              <svg
                viewBox='0 0 24 24'
                fill='none'
                stroke='currentColor'
                strokeWidth='1.5'
              >
                <circle cx='12' cy='12' r='10' />
                <path d='M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z' />
              </svg>
            </div>
            <div>
              <strong>Website</strong>
              <a
                href='https://www.cuttingedgeltd.com'
                target='_blank'
                rel='noopener noreferrer'
              >
                www.cuttingedgeltd.com
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ── Main content ── */}
      <div className={styles.main}>
        <div className={styles.container}>
          <div className={styles.heading}>
            <span className={styles.eyebrow}>Get In Touch</span>
            <h2>Let&apos;s Build Something Exceptional</h2>
            <div className={styles.divider} />
            <p>
              Ready to transform your hospitality asset? Our expert team is here
              to guide you from vision to reality.
            </p>
          </div>

          <div className={styles.layout}>
            {/* ── Left: executives + company registration ── */}
            <div className={styles.sidebar}>
              <div className={styles.execCard}>
                <h3>
                  <svg
                    viewBox='0 0 24 24'
                    fill='none'
                    stroke='currentColor'
                    strokeWidth='1.5'
                  >
                    <path d='M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2' />
                    <circle cx='9' cy='7' r='4' />
                    <path d='M23 21v-2a4 4 0 0 0-3-3.87' />
                    <path d='M16 3.13a4 4 0 0 1 0 7.75' />
                  </svg>
                  Executive Leadership
                </h3>
                {executives.map(e => (
                  <div key={e.name} className={styles.exec}>
                    <div className={styles.avatar}>{e.initials}</div>
                    <div className={styles.execInfo}>
                      <strong>{e.name}</strong>
                      <span>{e.role}</span>
                      <a href={e.href} className={styles.execPhone}>
                        <svg
                          viewBox='0 0 24 24'
                          fill='none'
                          stroke='currentColor'
                          strokeWidth='1.5'
                        >
                          <path d='M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.44 2 2 0 0 1 3.6 1.27h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.91a16 16 0 0 0 6.06 6.06l.92-.92a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z' />
                        </svg>
                        {e.phone}
                      </a>
                      <a href={e.hrefMail} className={styles.execPhone}>
                        <svg
                          viewBox='0 0 24 24'
                          fill='none'
                          stroke='currentColor'
                          strokeWidth='1.5'
                        >
                          <path d='M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.44 2 2 0 0 1 3.6 1.27h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.91a16 16 0 0 0 6.06 6.06l.92-.92a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z' />
                        </svg>
                        {e.mail}
                      </a>
                    </div>
                  </div>
                ))}
              </div>

              <div className={styles.regCard}>
                <div className={styles.regBadge}>RC</div>
                <div>
                  <strong>Company Registration</strong>
                  <p>RC: 8358277</p>
                  <p>Cutting-Edge Presentation and Solutions Ltd</p>
                </div>
              </div>

              <Link href='/quote' className={styles.quoteBtn}>
                <svg
                  viewBox='0 0 24 24'
                  fill='none'
                  stroke='currentColor'
                  strokeWidth='2'
                >
                  <path d='M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z' />
                  <polyline points='14 2 14 8 20 8' />
                  <line x1='16' y1='13' x2='8' y2='13' />
                  <line x1='16' y1='17' x2='8' y2='17' />
                  <polyline points='10 9 9 9 8 9' />
                </svg>
                Request a Formal Proposal
                <svg
                  viewBox='0 0 24 24'
                  fill='none'
                  stroke='currentColor'
                  strokeWidth='2.5'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  className={styles.arrow}
                >
                  <path d='M5 12h14M12 5l7 7-7 7' />
                </svg>
              </Link>
            </div>

            {/* ── Right: enquiry form ── */}
            <div className={styles.formWrap}>
              <div className={styles.formCard}>
                <div className={styles.formHeader}>
                  <h3>Send an Enquiry</h3>
                  <p>Our team will respond within 24 business hours.</p>
                </div>

                <form onSubmit={handleSubmit} className={styles.form}>
                  <div className={styles.row}>
                    <div className={styles.field}>
                      <label htmlFor='contact-name'>
                        Full Name <span>*</span>
                      </label>
                      <input
                        id='contact-name'
                        type='text'
                        name='name'
                        value={form.name}
                        onChange={handleChange}
                        required
                        placeholder='Your full name'
                        autoComplete='name'
                      />
                    </div>
                    <div className={styles.field}>
                      <label htmlFor='contact-company'>
                        Company / Organisation
                      </label>
                      <input
                        id='contact-company'
                        type='text'
                        name='company'
                        value={form.company}
                        onChange={handleChange}
                        placeholder='Your company name'
                        autoComplete='organization'
                      />
                    </div>
                  </div>

                  <div className={styles.row}>
                    <div className={styles.field}>
                      <label htmlFor='contact-email'>
                        Email Address <span>*</span>
                      </label>
                      <input
                        id='contact-email'
                        type='email'
                        name='email'
                        value={form.email}
                        onChange={handleChange}
                        required
                        placeholder='your@email.com'
                        autoComplete='email'
                      />
                    </div>
                    <div className={styles.field}>
                      <label htmlFor='contact-phone'>Phone Number</label>
                      <input
                        id='contact-phone'
                        type='tel'
                        name='phone'
                        value={form.phone}
                        onChange={handleChange}
                        placeholder='+234 ...'
                        autoComplete='tel'
                      />
                    </div>
                  </div>

                  <div className={styles.field}>
                    <label htmlFor='contact-service'>Service of Interest</label>
                    <div className={styles.selectWrap}>
                      <select
                        id='contact-service'
                        name='service'
                        value={form.service}
                        onChange={handleChange}
                      >
                        <option value=''>Select a service…</option>
                        {serviceOptions.map(s => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                      <svg
                        viewBox='0 0 24 24'
                        fill='none'
                        stroke='currentColor'
                        strokeWidth='2'
                      >
                        <polyline points='6 9 12 15 18 9' />
                      </svg>
                    </div>
                  </div>

                  <div className={styles.field}>
                    <label htmlFor='contact-message'>
                      Message <span>*</span>
                    </label>
                    <textarea
                      id='contact-message'
                      name='message'
                      value={form.message}
                      onChange={handleChange}
                      required
                      placeholder='Tell us about your project or enquiry…'
                      rows={5}
                    />
                  </div>

                  <button type='submit' className={styles.submitBtn}>
                    Send Enquiry
                    <svg
                      viewBox='0 0 24 24'
                      fill='none'
                      stroke='currentColor'
                      strokeWidth='2.5'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                    >
                      <path d='M5 12h14M12 5l7 7-7 7' />
                    </svg>
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
