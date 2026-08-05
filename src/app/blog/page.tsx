import Link from 'next/link'
import Navbar from '@/components/Navbar/Navbar'
import Footer from '@/components/Footer/Footer'
import styles from './page.module.scss'

const posts = [
  {
    slug: 'nigeria-hospitality-investment-2026',
    category: 'Market Intelligence',
    date: 'July 2026',
    title: 'Nigeria\'s Hotel Investment Outlook: Opportunities in 2026',
    excerpt:
      'With occupancy rates stabilising post-pandemic and a growing middle class demanding quality accommodation, Nigeria\'s hospitality sector is entering a new growth phase. Here is where the capital is moving.',
  },
  {
    slug: 'operational-efficiency-hotels',
    category: 'Operational Excellence',
    date: 'June 2026',
    title: 'Five Operational Levers Every Hotel Owner Must Pull in 2026',
    excerpt:
      'Labour costs, energy consumption, and F&B efficiency are the three biggest drains on hotel profitability. We break down the interventions that consistently deliver 15–25% EBITDA improvement.',
  },
  {
    slug: 'abuja-hotel-development-pipeline',
    category: 'Development',
    date: 'May 2026',
    title: 'Abuja\'s Hotel Development Pipeline: What the Data Shows',
    excerpt:
      'A pipeline analysis of approved hotel projects in the FCT reveals a concentration in the mid-scale segment — and a critical under-supply of branded limited-service properties near the airport corridor.',
  },
  {
    slug: 'asset-management-dormant-properties',
    category: 'Asset Management',
    date: 'April 2026',
    title: 'Unlocking Value in Dormant Hotel Assets Across West Africa',
    excerpt:
      'Thousands of hotel keys across Nigeria and Ghana sit at sub-30% occupancy not because of demand shortfall, but because of correctable operational and positioning failures. A case for proactive asset management.',
  },
  {
    slug: 'ndpr-hospitality-compliance',
    category: 'Regulatory',
    date: 'March 2026',
    title: 'NDPR Compliance for Hospitality Operators: A Practical Guide',
    excerpt:
      'Nigeria\'s Data Protection Regulation imposes clear obligations on hotels handling guest data. From PMS integrations to loyalty programmes, here is what compliance looks like in practice.',
  },
  {
    slug: 'corporate-funding-hotel-projects',
    category: 'Funding & Advisory',
    date: 'February 2026',
    title: 'Securing Capital for Hotel Projects: Debt, Equity and Hybrid Structures',
    excerpt:
      'The financing landscape for Nigerian hospitality projects has matured significantly. We outline the structures — from development finance institutions to private equity — that are actively deploying into the sector.',
  },
]

export const metadata = {
  title: 'Blog & Insights | CEPSL',
  description:
    'Expert commentary on Nigeria\'s hospitality investment landscape, hotel operations, asset management, and regulatory developments.',
}

export default function BlogPage () {
  return (
    <>
      <Navbar />
      <main className={styles.main}>
        {/* ── Hero ── */}
        <section className={styles.hero}>
          <div className={styles.heroInner}>
            <span className={styles.eyebrow}>Insights &amp; Commentary</span>
            <h1>Blog &amp; News</h1>
            <p>
              Expert perspectives on Nigeria&apos;s hospitality sector — investment
              intelligence, operational best practice, and market analysis from
              the CEPSL team.
            </p>
          </div>
        </section>

        {/* ── Posts grid ── */}
        <section className={styles.grid}>
          <div className={styles.container}>
            {posts.map(post => (
              <article key={post.slug} className={styles.card}>
                <div className={styles.cardMeta}>
                  <span className={styles.category}>{post.category}</span>
                  <span className={styles.date}>{post.date}</span>
                </div>
                <h2 className={styles.cardTitle}>{post.title}</h2>
                <p className={styles.cardExcerpt}>{post.excerpt}</p>
                <div className={styles.cardFooter}>
                  <Link href={`/blog/${post.slug}`} className={styles.readMore}>
                    Read article
                    <svg
                      width='14'
                      height='14'
                      viewBox='0 0 24 24'
                      fill='none'
                      stroke='currentColor'
                      strokeWidth='2'
                      strokeLinecap='round'
                      strokeLinejoin='round'
                    >
                      <line x1='5' y1='12' x2='19' y2='12' />
                      <polyline points='12 5 19 12 12 19' />
                    </svg>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
