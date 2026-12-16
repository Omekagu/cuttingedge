import type { Metadata } from 'next'
import { createPageMetadata } from '@/lib/seo'
import Navbar from '@/components/Navbar/Navbar'
import Footer from '@/components/Footer/Footer'
import styles from './page.module.scss'

export const metadata: Metadata = createPageMetadata({
  title: 'Terms & Conditions',
  description: 'Terms and conditions for using the CEPSL website and services.',
  path: '/terms/'
})

export default function TermsPage () {
  return (
    <>
      <Navbar />
      <main>
        <section className={styles.hero}>
          <div className={styles.heroInner}>
            <span className={styles.eyebrow}>Legal</span>
            <h1>Terms &amp; Conditions</h1>
            <p>Last updated: 21 July 2026</p>
          </div>
        </section>

        <article className={styles.content}>
          <p className={styles.intro}>
            These Terms and Conditions (&ldquo;Terms&rdquo;) govern the
            relationship between Cutting-Edge Presentation and Solutions Ltd
            (&ldquo;CEPSL&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) and any
            individual or organisation (&ldquo;Client&rdquo;, &ldquo;you&rdquo;)
            that engages our services or uses this website. By engaging CEPSL or
            accessing this website, you agree to be bound by these Terms.
          </p>

          <h2>1. Company Information</h2>
          <p>
            Cutting-Edge Presentation and Solutions Ltd (CEPSL) is a company
            registered in Nigeria. Our registered address is 5 Adamu Fika
            Street, Life-Camp, Abuja, Federal Capital Territory, Nigeria.
          </p>

          <h2>2. Services</h2>
          <p>
            CEPSL provides hospitality consulting and advisory services across
            seven service pillars: Operational Efficiency, Hospitality
            Development, Set Up and Equipping, Corporate Funding &amp; Financial
            Advisory, Design &amp; Technical Support, Hospitality 360° Suite,
            and Asset Management. The specific scope of services for each
            engagement shall be set out in a separate Service Agreement or
            Letter of Engagement signed by both parties.
          </p>

          <h2>3. Fees and Payment</h2>
          <ul>
            <li>
              All engagements are subject to a mandatory{' '}
              <strong>Engagement Fee of ₦5,000,000</strong> payable prior to
              commencement, irrespective of the services selected.
            </li>
            <li>
              Service fees are as published on our website or as set out in the
              relevant Letter of Engagement. Fees are indicative and may vary
              depending on project scope, complexity, and location.
            </li>
            <li>
              Where a promotional discount has been offered (including the
              90-day 50% discount active July– September 2026), this applies to
              service fees only and not to the Engagement Fee.
            </li>
            <li>
              All fees are quoted in Nigerian Naira (NGN) unless otherwise
              stated. CEPSL reserves the right to invoice in USD or GBP
              equivalent for cross-border engagements.
            </li>
            <li>
              Invoices are payable within 14 days of issue unless otherwise
              agreed. Late payments attract interest at 2% per month on the
              outstanding balance.
            </li>
            <li>
              Third-party costs (professional fees, procurement, travel,
              regulatory approvals) are not included in CEPSL&rsquo;s fees
              unless expressly stated and will be billed at cost.
            </li>
          </ul>

          <h2>4. Intellectual Property</h2>
          <p>
            All reports, designs, strategies, documents, and materials produced
            by CEPSL in the course of an engagement remain the intellectual
            property of CEPSL until full payment has been received, at which
            point ownership transfers to the Client. Generic methodologies,
            tools, and frameworks developed by CEPSL remain CEPSL&rsquo;s
            property at all times.
          </p>

          <h2>5. Confidentiality</h2>
          <p>
            Both parties agree to keep confidential all information disclosed in
            connection with the engagement that is not already in the public
            domain. CEPSL will not disclose Client information to third parties
            without written consent, except where required by law or regulatory
            authority. This obligation survives termination of the engagement
            for a period of three (3) years.
          </p>

          <h2>6. Limitation of Liability</h2>
          <p>
            CEPSL&rsquo;s liability to any Client for any cause whatsoever, and
            regardless of the form of action, shall not exceed the total fees
            paid by that Client in the twelve (12) months preceding the claim.
            CEPSL shall not be liable for any indirect, special, consequential,
            or punitive damages, including loss of profit, business, revenue,
            goodwill, or data, even if advised of the possibility of such loss.
          </p>

          <h2>7. Force Majeure</h2>
          <p>
            Neither party shall be in breach of its obligations or liable for
            delay in performing, or failure to perform, any of its obligations
            under these Terms if such delay or failure results from events or
            circumstances beyond its reasonable control, including but not
            limited to acts of God, government actions, civil unrest, or
            telecommunications failure.
          </p>

          <h2>8. Termination</h2>
          <p>
            Either party may terminate a service engagement by giving thirty
            (30) days&rsquo; written notice. Upon termination, the Client shall
            pay all fees for services rendered up to the termination date. The
            Engagement Fee is non-refundable.
          </p>

          <h2>9. Website Use</h2>
          <p>
            The content on this website is provided for general information
            purposes only. While we endeavour to keep it accurate and up to
            date, CEPSL makes no representations or warranties of any kind,
            express or implied, about the completeness, accuracy, reliability,
            or suitability of the information. You should not rely solely on the
            information on this website when making commercial decisions.
          </p>

          <h2>10. Data Protection</h2>
          <p>
            CEPSL processes personal data in accordance with the Nigeria Data
            Protection Regulation (NDPR) 2019 and the Nigeria Data Protection
            Act 2023. Personal data collected through this website (including
            through the proposal request form) is used solely to respond to your
            enquiry and to communicate about CEPSL services. We do not sell your
            personal data. For more information, see our{' '}
            <a href='/cookie-policy'>Cookie Policy</a>.
          </p>

          <h2>11. Governing Law</h2>
          <p>
            These Terms and any dispute or claim arising from them (including
            non-contractual disputes) shall be governed by and construed in
            accordance with the laws of the Federal Republic of Nigeria. Each
            party irrevocably agrees to submit to the exclusive jurisdiction of
            the courts of Abuja, Nigeria.
          </p>

          <h2>12. Dispute Resolution</h2>
          <p>
            In the event of a dispute, the parties shall first attempt to
            resolve it amicably through good-faith negotiation within thirty
            (30) days of written notice. If unresolved, the dispute shall be
            referred to arbitration under the Arbitration and Conciliation Act
            of Nigeria, conducted in Abuja, Nigeria, in the English language.
          </p>

          <h2>13. Amendments</h2>
          <p>
            CEPSL reserves the right to amend these Terms at any time.
            Amendments take effect upon publication on this website. Continued
            use of this website or CEPSL services following an amendment
            constitutes acceptance of the revised Terms.
          </p>

          <h2>14. Contact</h2>
          <p>
            For any legal enquiries, please contact us at{' '}
            <a href='mailto:info@cuttingedgeltd.com'>info@cuttingedgeltd.com</a>
            .
          </p>
          <address>
            Cutting-Edge Presentation and Solutions Ltd (CEPSL)
            <br />
            5 Adamu Fika Street, Life-Camp
            <br />
            Abuja, Federal Capital Territory, Nigeria
            <br />
          </address>
        </article>
      </main>
      <Footer />
    </>
  )
}
