import type { Metadata } from 'next'
import { createPageMetadata } from '@/lib/seo'
import Navbar from '@/components/Navbar/Navbar'
import Footer from '@/components/Footer/Footer'
import styles from './page.module.scss'

export const metadata: Metadata = createPageMetadata({
  title: 'Cookie Policy',
  description: 'Learn how CEPSL uses cookies and similar technologies on this website.',
  path: '/cookie-policy/'
})

export default function CookiePolicyPage () {
  return (
    <>
      <Navbar />
      <main>
        <section className={styles.hero}>
          <div className={styles.heroInner}>
            <span className={styles.eyebrow}>Legal</span>
            <h1>Cookie Policy</h1>
            <p>Last updated: 21 July 2026</p>
          </div>
        </section>

        <article className={styles.content}>
          <h2>1. What Are Cookies?</h2>
          <p>
            Cookies are small text files placed on your device when you visit a
            website. They allow the site to recognise your device on subsequent
            visits and help us understand how you use our services.
          </p>

          <h2>2. How We Use Cookies</h2>
          <p>
            Cutting-Edge Presentation and Solutions Ltd (CEPSL) uses cookies for
            the following purposes:
          </p>
          <ul>
            <li>
              <strong>Essential cookies</strong> — Required for the website to
              function correctly. These cannot be disabled.
            </li>
            <li>
              <strong>Analytics cookies</strong> — Help us understand which
              pages are visited most and how visitors navigate the site,
              allowing us to improve our content and user experience.
            </li>
            <li>
              <strong>Preference cookies</strong> — Remember your settings and
              choices to personalise your experience on return visits.
            </li>
            <li>
              <strong>Marketing cookies</strong> — Used to show you relevant
              content and measure the effectiveness of our communications. These
              are only set if you consent.
            </li>
          </ul>

          <h2>3. Third-Party Cookies</h2>
          <p>
            We may embed content or tools from third parties (such as Google
            Analytics, LinkedIn Insight Tag, or embedded maps). These third
            parties may set their own cookies subject to their own privacy
            policies. We have no control over these cookies.
          </p>

          <h2>4. Your Cookie Choices</h2>
          <p>
            You can control and manage cookies in your browser settings. Please
            note that removing or blocking certain cookies may impact the
            functionality of this website. Most browsers allow you to:
          </p>
          <ul>
            <li>View what cookies are stored and delete them individually</li>
            <li>Block third-party cookies</li>
            <li>Block all cookies from specific sites</li>
            <li>Block all cookies from being set</li>
          </ul>
          <p>
            For guidance on managing cookies in your specific browser, visit{' '}
            <strong>www.aboutcookies.org</strong>.
          </p>

          <h2>5. Nigeria Data Protection Regulation (NDPR)</h2>
          <p>
            CEPSL is committed to compliance with the Nigeria Data Protection
            Regulation (NDPR) 2019 and the Nigeria Data Protection Act 2023. Our
            use of cookies is limited to lawful purposes and we do not sell or
            trade personal data obtained through cookies. For more information
            on how we process personal data, please refer to our{' '}
            <a href='/terms'>Terms &amp; Conditions</a>.
          </p>

          <h2>6. Cookie Retention</h2>
          <p>
            Session cookies are deleted when you close your browser. Persistent
            cookies remain on your device for a set period or until you delete
            them manually. Analytics cookies typically expire after 26 months;
            marketing cookies vary by provider.
          </p>

          <h2>7. Updates to This Policy</h2>
          <p>
            We may update this Cookie Policy from time to time to reflect
            changes in technology, legislation, or our business practices. The
            &ldquo;last updated&rdquo; date at the top of this page will reflect
            any changes. Continued use of our website after an update
            constitutes acceptance of the revised policy.
          </p>

          <h2>8. Contact Us</h2>
          <p>
            If you have any questions about how we use cookies, please contact
            us at{' '}
            <a href='mailto:info@cuttingedgeltd.com'>info@cuttingedgeltd.com</a>{' '}
            or write to us at:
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
