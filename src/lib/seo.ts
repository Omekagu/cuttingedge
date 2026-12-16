import type { Metadata } from 'next'

export const SITE_NAME = 'CEPSL'
export const SITE_URL = new URL('https://cuttingedgeltd.com')

export function absoluteUrl (path: string) {
  return new URL(path, SITE_URL).toString()
}

export function createPageMetadata ({
  title,
  description,
  path
}: {
  title: string
  description: string
  path: string
}): Metadata {
  const brandedTitle = `${title} | ${SITE_NAME}`
  const url = absoluteUrl(path)

  return {
    title,
    description,
    alternates: {
      canonical: url
    },
    openGraph: {
      title: brandedTitle,
      description,
      url,
      siteName: SITE_NAME,
      locale: 'en_NG',
      type: 'website'
    },
    twitter: {
      card: 'summary',
      title: brandedTitle,
      description
    }
  }
}

export function serializeJsonLd (data: object) {
  return JSON.stringify(data).replace(/</g, '\\u003c')
}
