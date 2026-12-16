import type { Metadata } from 'next'
import './globals.scss'
import CookieConsent from '@/components/CookieConsent/CookieConsent'
import { absoluteUrl, serializeJsonLd, SITE_NAME, SITE_URL } from '@/lib/seo'

const description =
  'CEPSL helps hotel owners, investors and developers in Nigeria improve hotel performance through asset management, development, operations and project advisory.'

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': absoluteUrl('/#organization'),
  name: 'Cutting-Edge Presentation and Solutions Ltd',
  alternateName: SITE_NAME,
  url: SITE_URL.toString(),
  logo: absoluteUrl('/images/logo.png'),
  email: 'info@cuttingedgeltd.com',
  telephone: '+2348169213188',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '5 Adamu Fika Street, Life-Camp',
    addressLocality: 'Abuja',
    addressRegion: 'Federal Capital Territory',
    addressCountry: 'NG'
  },
  areaServed: [
    { '@type': 'Country', name: 'Nigeria' },
    { '@type': 'Place', name: 'West Africa' }
  ],
  knowsAbout: [
    'Hotel asset management',
    'Hospitality consulting',
    'Hotel development',
    'Hotel operations',
    'Hospitality project advisory'
  ]
}

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': absoluteUrl('/#website'),
  url: SITE_URL.toString(),
  name: SITE_NAME,
  publisher: { '@id': absoluteUrl('/#organization') },
  inLanguage: 'en-NG'
}

export const metadata: Metadata = {
  metadataBase: SITE_URL,
  icons: {
    icon: '/images/logo.png'
  },
  title: {
    default: 'Hotel Consulting & Asset Management in Nigeria | CEPSL',
    template: '%s | CEPSL'
  },
  description,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1
    }
  },
  openGraph: {
    title: 'Hotel Consulting & Asset Management in Nigeria | CEPSL',
    description,
    url: absoluteUrl('/'),
    siteName: SITE_NAME,
    locale: 'en_NG',
    type: 'website'
  },
  twitter: {
    card: 'summary',
    title: 'Hotel Consulting & Asset Management in Nigeria | CEPSL',
    description
  }
}

export default function RootLayout ({
  children
}: {
  children: React.ReactNode
}) {
  return (
    <html lang='en'>
      <body>
        <script
          type='application/ld+json'
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(organizationSchema) }}
        />
        <script
          type='application/ld+json'
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(websiteSchema) }}
        />
        {children}
        <CookieConsent />
      </body>
    </html>
  )
}
