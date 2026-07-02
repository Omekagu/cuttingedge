import type { Metadata } from 'next'
import './globals.scss'

export const metadata: Metadata = {
  title: 'CEPSL – Cutting-Edge Presentation and Solutions Ltd',
  description:
    'A strategic catalyst for hospitality growth and excellence across Nigeria and West Africa. Asset management, procurement, financial advisory, and project recovery.',
  keywords: 'hospitality, Nigeria, hotel investment, asset management, CEPSL'
}

export default function RootLayout ({
  children
}: {
  children: React.ReactNode
}) {
  return (
    <html lang='en'>
      <body>{children}</body>
    </html>
  )
}
