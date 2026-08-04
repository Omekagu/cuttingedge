'use client'

import { useState, useMemo } from 'react'
import styles from './QuoteForm.module.scss'

const ENGAGEMENT_FEE = 5_000_000
const DISCOUNT_END = new Date('2026-09-30T23:59:59')

type Pkg = {
  slug: string
  number: string
  label: string
  price: number
  priceNote?: string
  items: string[]
}

const PACKAGES: Pkg[] = [
  {
    slug: 'operational-efficiency',
    number: '01',
    label: 'Operational Efficiency',
    price: 10_000_000,
    items: [
      'Operational Efficiency Assessment',
      'Green Energy Integration',
      'Resource Workflow Efficiency',
      'Smart Utility Management'
    ]
  },
  {
    slug: 'hospitality-development',
    number: '02',
    label: 'Hospitality Development',
    price: 4_000_000,
    priceNote: '+ 10% of procurement cost',
    items: [
      'Infrastructure Restoration',
      'FF&E Procurement & Revamp',
      'Facility Upgrade & Expansion'
    ]
  },
  {
    slug: 'setup-equipping-management',
    number: '03',
    label: 'Set Up, Equipping & Management',
    price: 20_000_000,
    items: [
      'Branding & Workforce Capacity Building',
      'Sensor & Guest Experience Design',
      'Revenue & PR / Marketing Execution'
    ]
  },
  {
    slug: 'corporate-funding-advisory',
    number: '04',
    label: 'Corporate Funding & Advisory',
    price: 90_000_000,
    items: [
      'Institutional Funding Package / Brokerage',
      'Debt & / or Equity Funding Provision',
      'Sweat Equity Funding Provision'
    ]
  },
  {
    slug: 'design-technical-support',
    number: '05',
    label: 'Design & Technical Support',
    price: 21_000_000,
    priceNote: '+ % depending on scope',
    items: [
      'Architectural Design',
      'MEP – FLS Engineering',
      'Interior Spatial Planning',
      'ELV & Smart Network Designs'
    ]
  },
  {
    slug: 'hospitality-360',
    number: '06',
    label: 'Hospitality 360° Suite',
    price: 29_000_000,
    priceNote: '+ % depending on scope',
    items: [
      'Hospitality Project Advisory',
      'End-to-End Project Turnaround',
      'Sale & Leaseback Project Recovery'
    ]
  },
  {
    slug: 'asset-management',
    number: '07',
    label: 'Asset Management',
    price: 90_000_000,
    priceNote: 'Fee based on AUM % or performance',
    items: [
      'Capital Expenditure Oversight',
      'Asset Monitoring & Maintenance',
      'Design & Development'
    ]
  }
]

function fmt (n: number) {
  return '₦' + n.toLocaleString('en-NG')
}

export default function QuoteForm () {
  const discountActive = new Date() <= DISCOUNT_END

  const [selected, setSelected] = useState<Set<string>>(new Set())
  const [form, setForm] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    location: '',
    message: ''
  })
  const [error, setError] = useState('')

  function toggle (slug: string) {
    setSelected(prev => {
      const next = new Set(prev)
      if (next.has(slug)) next.delete(slug)
      else next.add(slug)
      return next
    })
  }

  const { serviceTotal, discount, total } = useMemo(() => {
    const serviceTotal = PACKAGES.filter(p => selected.has(p.slug)).reduce(
      (s, p) => s + p.price,
      0
    )
    const discount = discountActive ? Math.round(serviceTotal * 0.5) : 0
    const total = ENGAGEMENT_FEE + serviceTotal - discount
    return { serviceTotal, discount, total }
  }, [selected, discountActive])

  const selectedPkgs = PACKAGES.filter(p => selected.has(p.slug))

  function buildMailto (): string {
    let body = 'CEPSL SERVICE ENQUIRY\n'
    body += '='.repeat(44) + '\n\n'
    body += 'CONTACT DETAILS\n'
    body += '-'.repeat(24) + '\n'
    body += `Name:             ${form.name}\n`
    body += `Company/Property: ${form.company || '—'}\n`
    body += `Email:            ${form.email}\n`
    body += `Phone:            ${form.phone}\n`
    body += `Location:         ${form.location || '—'}\n\n`
    body += 'SELECTED SERVICES\n'
    body += '-'.repeat(24) + '\n'
    body += `Engagement Fee (mandatory): N${ENGAGEMENT_FEE.toLocaleString()}\n\n`
    selectedPkgs.forEach(p => {
      body += `${p.number}) ${p.label}\n`
      body += `    Indicative Fee: N${p.price.toLocaleString()}${
        p.priceNote ? ` (${p.priceNote})` : ''
      }\n`
    })
    body += '\n' + '='.repeat(44) + '\n'
    if (serviceTotal > 0) {
      body += `Service Fees Subtotal:    N${serviceTotal.toLocaleString()}\n`
    }
    if (discount > 0) {
      body += `50% Promo Discount:      -N${discount.toLocaleString()}\n`
    }
    body += `Engagement Fee:           N${ENGAGEMENT_FEE.toLocaleString()}\n`
    body += `TOTAL (INDICATIVE):       N${total.toLocaleString()}\n`
    if (form.message) {
      body += `\nADDITIONAL NOTES\n-`.repeat(1) + '-'.repeat(23) + '\n'
      body += form.message + '\n'
    }
    body += '\n---\nSubmitted via the CEPSL website proposal form\n'

    const subject = encodeURIComponent(
      `CEPSL Enquiry – ${form.name}${form.company ? ` / ${form.company}` : ''}`
    )
    return `mailto:info@cuttingedgeltd.com?subject=${subject}&body=${encodeURIComponent(
      body
    )}`
  }

  function handleSubmit (e: React.FormEvent) {
    e.preventDefault()
    if (selected.size === 0) {
      setError('Please select at least one service package above.')
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    if (!form.name.trim() || !form.email.trim() || !form.phone.trim()) {
      setError('Please fill in your name, email address, and phone number.')
      return
    }
    setError('')
    window.location.href = buildMailto()
  }

  return (
    <>
      {/* ── Hero ── */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <span className={styles.eyebrow}>Tailored Solutions</span>
          <h1 className={styles.heroTitle}>Request a Proposal</h1>
          <p className={styles.heroSub}>
            Select the service packages that match your needs, review indicative
            fees, and send your enquiry directly to our team.
          </p>
        </div>
      </section>

      {/* ── Promo banner ── */}
      {discountActive && (
        <div className={styles.promoBanner}>
          <svg
            width='18'
            height='18'
            viewBox='0 0 24 24'
            fill='none'
            stroke='currentColor'
            strokeWidth='2.5'
            strokeLinecap='round'
            strokeLinejoin='round'
          >
            <circle cx='12' cy='12' r='10' />
            <line x1='12' y1='8' x2='12' y2='12' />
            <line x1='12' y1='16' x2='12.01' y2='16' />
          </svg>
          <div>
            <strong>90-Day Promotional Offer — 50% off all service fees</strong>
            <span>
              Active now &middot; Expires 30 September 2026 &middot; Engagement
              fee applies as standard
            </span>
          </div>
        </div>
      )}

      {/* ── Main content ── */}
      <section className={styles.main}>
        <div className={styles.inner}>
          {/* ── Left: package selection ── */}
          <div className={styles.packages}>
            {/* Engagement fee callout */}
            <div className={styles.engagementFee}>
              <svg
                viewBox='0 0 24 24'
                fill='none'
                stroke='currentColor'
                strokeWidth='1.5'
              >
                <line x1='12' y1='1' x2='12' y2='23' />
                <path d='M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6' />
              </svg>
              <div>
                <strong>Engagement Fee — Always Included</strong>
                <span>₦5,000,000</span>
                <small>
                  Mandatory base fee payable prior to commencement, irrespective
                  of services selected
                </small>
              </div>
            </div>

            <p className={styles.sectionLabel}>
              Choose your service packages — click to select
            </p>

            <div className={styles.packageGrid}>
              {PACKAGES.map(pkg => {
                const isSelected = selected.has(pkg.slug)
                return (
                  <div
                    key={pkg.slug}
                    className={`${styles.packageCard} ${
                      isSelected ? styles.selected : ''
                    }`}
                    onClick={() => toggle(pkg.slug)}
                    role='checkbox'
                    aria-checked={isSelected}
                    tabIndex={0}
                    onKeyDown={e =>
                      (e.key === ' ' || e.key === 'Enter') && toggle(pkg.slug)
                    }
                  >
                    <div className={styles.pkgCheck}>
                      {isSelected && (
                        <svg
                          viewBox='0 0 24 24'
                          fill='none'
                          stroke='currentColor'
                          strokeWidth='3.5'
                          strokeLinecap='round'
                          strokeLinejoin='round'
                        >
                          <polyline points='20 6 9 17 4 12' />
                        </svg>
                      )}
                    </div>
                    <div className={styles.pkgNum}>{pkg.number}</div>
                    <div className={styles.pkgName}>{pkg.label}</div>
                    <div className={styles.pkgPrice}>{fmt(pkg.price)}</div>
                    {pkg.priceNote && (
                      <div className={styles.pkgPriceNote}>{pkg.priceNote}</div>
                    )}
                    {discountActive && (
                      <div className={styles.pkgDiscount}>
                        50% off today → {fmt(Math.round(pkg.price * 0.5))}
                      </div>
                    )}
                    <ul className={styles.pkgItems}>
                      {pkg.items.map(item => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                )
              })}
            </div>
          </div>

          {/* ── Right: summary + contact form ── */}
          <aside className={styles.panel}>
            {/* Order summary */}
            <div className={styles.summary}>
              <div className={styles.summaryTitle}>Order Summary</div>

              <div className={styles.summaryRow}>
                <span>Engagement Fee</span>
                <strong>{fmt(ENGAGEMENT_FEE)}</strong>
              </div>

              {selectedPkgs.length === 0 ? (
                <p className={styles.noSelection}>
                  No service packages selected yet
                </p>
              ) : (
                selectedPkgs.map(p => (
                  <div key={p.slug} className={styles.summaryRow}>
                    <span>{p.label}</span>
                    <strong>{fmt(p.price)}</strong>
                  </div>
                ))
              )}

              <div className={styles.summaryDivider} />

              {serviceTotal > 0 && (
                <div className={styles.summaryRow}>
                  <span>Service Total</span>
                  <strong>{fmt(serviceTotal)}</strong>
                </div>
              )}

              {discount > 0 && (
                <div className={styles.discountRow}>
                  <span>50% Promo Discount</span>
                  <strong>− {fmt(discount)}</strong>
                </div>
              )}

              <div className={styles.summaryTotal}>
                <span>Indicative Total</span>
                <strong>{fmt(total)}</strong>
              </div>

              <p className={styles.summaryNote}>
                Fees shown are indicative. Final fees are confirmed in the
                Letter of Engagement.
              </p>
            </div>

            {/* Contact form */}
            <form
              className={styles.contactForm}
              onSubmit={handleSubmit}
              noValidate
            >
              <div className={styles.formTitle}>Your Details</div>

              <div className={styles.field}>
                <label htmlFor='q-name'>
                  Full Name <span>*</span>
                </label>
                <input
                  id='q-name'
                  type='text'
                  placeholder='Your full name'
                  value={form.name}
                  onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                />
              </div>

              <div className={styles.field}>
                <label htmlFor='q-company'>Company / Property</label>
                <input
                  id='q-company'
                  type='text'
                  placeholder='Your company or hotel name'
                  value={form.company}
                  onChange={e =>
                    setForm(f => ({ ...f, company: e.target.value }))
                  }
                />
              </div>

              <div className={styles.fieldRow}>
                <div className={styles.field}>
                  <label htmlFor='q-email'>
                    Email <span>*</span>
                  </label>
                  <input
                    id='q-email'
                    type='email'
                    placeholder='your@email.com'
                    value={form.email}
                    onChange={e =>
                      setForm(f => ({ ...f, email: e.target.value }))
                    }
                  />
                </div>
                <div className={styles.field}>
                  <label htmlFor='q-phone'>
                    Phone <span>*</span>
                  </label>
                  <input
                    id='q-phone'
                    type='tel'
                    placeholder='+234 ...'
                    value={form.phone}
                    onChange={e =>
                      setForm(f => ({ ...f, phone: e.target.value }))
                    }
                  />
                </div>
              </div>

              <div className={styles.field}>
                <label htmlFor='q-location'>Location</label>
                <input
                  id='q-location'
                  type='text'
                  placeholder='City, State / Country'
                  value={form.location}
                  onChange={e =>
                    setForm(f => ({ ...f, location: e.target.value }))
                  }
                />
              </div>

              <div className={styles.field}>
                <label htmlFor='q-message'>Additional Notes</label>
                <textarea
                  id='q-message'
                  placeholder='Tell us about your project, timeline, or any specific requirements...'
                  value={form.message}
                  onChange={e =>
                    setForm(f => ({ ...f, message: e.target.value }))
                  }
                />
              </div>

              {error && <p className={styles.errorMsg}>{error}</p>}

              <button
                type='submit'
                className={styles.submitBtn}
                disabled={selected.size === 0}
              >
                Send Enquiry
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
                  <line x1='22' y1='2' x2='11' y2='13' />
                  <polygon points='22 2 15 22 11 13 2 9 22 2' />
                </svg>
              </button>

              <p className={styles.requiredNote}>
                * Required &nbsp;&middot;&nbsp; Opens your email client
                pre-filled with your selection
              </p>
            </form>
          </aside>
        </div>
      </section>
    </>
  )
}
