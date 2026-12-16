import type { Metadata } from 'next'
import { createPageMetadata } from '@/lib/seo'
import Navbar from '@/components/Navbar/Navbar'
import Footer from '@/components/Footer/Footer'
import QuoteForm from './QuoteForm'

export const metadata: Metadata = createPageMetadata({
  title: 'Request a Hotel Consulting Proposal',
  description:
    'Discuss your hotel project with CEPSL. Request a proposal for hospitality consulting, hotel development, funding advisory or asset management.',
  path: '/quote/'
})

export default function QuotePage() {
  return (
    <>
      <Navbar />
      <main>
        <QuoteForm />
      </main>
      <Footer />
    </>
  )
}
