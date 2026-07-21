import type { Metadata } from 'next'
import Navbar from '@/components/Navbar/Navbar'
import Footer from '@/components/Footer/Footer'
import QuoteForm from './QuoteForm'

export const metadata: Metadata = {
  title: 'Request a Proposal – CEPSL',
  description: 'Select your CEPSL service packages, review indicative fees, and send your enquiry directly to our team.',
}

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
