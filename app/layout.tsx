import type { Metadata } from 'next'
import './globals.css'

const SITE_URL = 'https://www.cleverbuildersflorida.com'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Clever Builders LLC | General Contractor in Naples, FL',
  description:
    'Licensed general contractor in Naples, FL. Kitchen and bathroom remodeling, custom showers, tile, flooring, and aging-in-place modifications across Collier County. Call (239) 200-1991.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Clever Builders LLC | General Contractor in Naples, FL',
    description:
      'Licensed general contractor in Naples, FL. Remodeling, custom showers, tile, flooring, and aging-in-place modifications across Collier County.',
    url: SITE_URL,
    siteName: 'Clever Builders LLC',
    locale: 'en_US',
    type: 'website',
  },
}

const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'GeneralContractor',
  '@id': `${SITE_URL}/#business`,
  name: 'Clever Builders LLC',
  url: SITE_URL,
  telephone: '+1-239-200-1991',
  image: `${SITE_URL}/photos/felix-final.jpeg`,
  priceRange: '$$',
  founder: {
    '@type': 'Person',
    name: 'Felix Gonzalez',
  },
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Naples',
    addressRegion: 'FL',
    addressCountry: 'US',
  },
  areaServed: [
    { '@type': 'City', name: 'Naples' },
    { '@type': 'City', name: 'Marco Island' },
    { '@type': 'City', name: 'Bonita Springs' },
    { '@type': 'City', name: 'Immokalee' },
    { '@type': 'AdministrativeArea', name: 'Collier County' },
  ],
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    opens: '08:00',
    closes: '20:00',
  },
  hasCredential: {
    '@type': 'EducationalOccupationalCredential',
    credentialCategory: 'Certified General Contractor License',
    identifier: 'CGC1538203',
    recognizedBy: {
      '@type': 'GovernmentOrganization',
      name: 'Florida Department of Business and Professional Regulation',
    },
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
        {children}
      </body>
    </html>
  )
}
