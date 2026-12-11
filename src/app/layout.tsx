import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/outfit';
import '@fontsource-variable/inter';
import Header from '@/components/Header';
import FloatingCalendly from '@/components/FloatingCalendly';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';
import {
  DEFAULT_OG_IMAGE,
  ORGANIZATION_ID,
  PERSON_ID,
  SITE_NAME,
  SITE_URL,
  WEBSITE_ID,
} from '@/lib/seo';
import './globals.css';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#b91c1c',
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Abhishek Patel, CPA, PLLC | Tax Preparation, Accounting & QuickBooks Services | Tomball, TX',
    template: '%s',
  },
  description:
    'Licensed Texas CPA in Tomball, TX providing individual & business tax preparation, QuickBooks setup, bookkeeping, payroll, and IRS representation nationwide.',
  keywords: [
    'Abhishek Patel CPA',
    'APCPA',
    'CPA Tomball TX',
    'Certified Public Accountant Tomball',
    'Tax Preparation Houston',
    'Small Business CPA Texas',
    'QuickBooks Setup',
    'Accounting Applications Implementation',
    'Account Reconciliations CPA',
    'IRS Representation CPA',
    'Form 1040 1065 1120S Tax Preparer',
    'Nationwide Virtual CPA',
    'Bookkeeping Payroll Tomball TX',
    'The Woodlands CPA',
    'Cypress TX CPA',
    'Spring TX CPA',
  ],
  authors: [{ name: 'Abhishek Patel, CPA, MSAT', url: `${SITE_URL}/about` }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: 'Accounting & Tax Services',
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: '/favicon.png', sizes: '64x64', type: 'image/png' },
      { url: '/assets/images/logo.png', sizes: '384x384', type: 'image/png' },
    ],
    apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    siteName: SITE_NAME,
    title: 'Abhishek Patel, CPA, PLLC | Tax Preparation, Accounting & QuickBooks Services',
    description:
      'Licensed Texas CPA providing proactive tax preparation, IRS representation, QuickBooks setup, and accounting services nationwide from Tomball, TX.',
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Abhishek Patel, CPA, PLLC | Tax, Accounting & QuickBooks CPA',
    description:
      'Expert tax preparation, QuickBooks setup, payroll, and IRS representation nationwide from Tomball, TX.',
    images: [DEFAULT_OG_IMAGE.url],
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['AccountingService', 'LocalBusiness'],
      '@id': ORGANIZATION_ID,
      name: SITE_NAME,
      legalName: SITE_NAME,
      alternateName: 'APCPA',
      url: SITE_URL,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/assets/images/logo.png`,
        width: 384,
        height: 384,
      },
      image: [
        `${SITE_URL}/assets/images/abhishek-patel-portrait.jpg`,
        `${SITE_URL}/assets/images/hero-nature.jpg`,
      ],
      description:
        'Full-service Certified Public Accountant firm in Tomball, TX providing individual and business tax preparation, QuickBooks setup, bookkeeping, payroll, business formation, and IRS representation nationwide.',
      telephone: '+1-860-984-2150',
      email: 'apatel@apcpa.us',
      priceRange: '$$',
      currenciesAccepted: 'USD',
      founder: { '@id': PERSON_ID },
      address: {
        '@type': 'PostalAddress',
        streetAddress: '13314 Columbia Key Dr',
        addressLocality: 'Tomball',
        addressRegion: 'TX',
        postalCode: '77377',
        addressCountry: 'US',
      },
      contactPoint: [
        {
          '@type': 'ContactPoint',
          telephone: '+1-860-984-2150',
          email: 'apatel@apcpa.us',
          contactType: 'customer service',
          availableLanguage: ['English'],
          areaServed: 'US',
        },
      ],
      areaServed: [
        { '@type': 'City', name: 'Tomball, TX' },
        { '@type': 'City', name: 'The Woodlands, TX' },
        { '@type': 'City', name: 'Spring, TX' },
        { '@type': 'City', name: 'Cypress, TX' },
        { '@type': 'City', name: 'Magnolia, TX' },
        { '@type': 'City', name: 'Pinehurst, TX' },
        { '@type': 'City', name: 'Katy, TX' },
        { '@type': 'City', name: 'Waller, TX' },
        { '@type': 'City', name: 'Hockley, TX' },
        { '@type': 'City', name: 'Houston, TX' },
        { '@type': 'State', name: 'Texas' },
        { '@type': 'State', name: 'California' },
        { '@type': 'State', name: 'Washington' },
        { '@type': 'State', name: 'Oregon' },
        { '@type': 'State', name: 'Arizona' },
        { '@type': 'State', name: 'Louisiana' },
        { '@type': 'State', name: 'Virginia' },
        { '@type': 'State', name: 'New York' },
        { '@type': 'State', name: 'Kansas' },
        { '@type': 'Country', name: 'United States' },
      ],
      knowsAbout: [
        'Federal and Multi-State Tax Preparation',
        'Proactive Tax Planning for Individuals and Small Businesses',
        'IRS Form 1040, Schedule C, Form 1065, Form 1120-S, Form 1120, Form 1041, Form 706, Form 990, Form 709',
        'Accounting Applications Implementation and QuickBooks Setup',
        'Accounting Support, Bookkeeping and Financial Statement Analysis',
        'Payroll Processing and Tax Filings (Forms 941, 940, W-2, 1099)',
        'Bank and Credit Card Account Reconciliations',
        'IRS Audit Representation and Penalty Abatement',
        'LLC, S-Corporation (Form 2553), and C-Corporation Formation',
      ],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'CPA, Tax & Accounting Services',
        itemListElement: [
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Tax Preparation & Planning',
              url: `${SITE_URL}/services#tax-preparation`,
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Accounting Applications Implementation & QuickBooks Setup',
              url: `${SITE_URL}/services#quickbooks`,
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Accounting Support',
              url: `${SITE_URL}/services#bookkeeping`,
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Payroll Processing',
              url: `${SITE_URL}/services#payroll`,
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Account Reconciliations',
              url: `${SITE_URL}/services#reconciliations`,
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'IRS Representation & Tax Relief',
              url: `${SITE_URL}/services#irs-representation`,
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: 'Business Formations & Advisory',
              url: `${SITE_URL}/services#business-formations`,
            },
          },
        ],
      },
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
          opens: '09:00',
          closes: '17:00',
        },
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Saturday', 'Sunday'],
          opens: '10:00',
          closes: '18:00',
        },
      ],
      sameAs: [
        'https://www.linkedin.com/in/abhishek-patel-cpa-msat-81194823',
        'https://poplme.co/hash/xGXzN12v/1/s',
      ],
    },
    {
      '@type': 'Person',
      '@id': PERSON_ID,
      name: 'Abhishek Patel',
      honorificSuffix: 'CPA, MSAT',
      jobTitle: 'Certified Public Accountant (CPA)',
      description:
        'Licensed Texas Certified Public Accountant (CPA) with over 12 years of extensive experience in accounting, financial statement analysis, multi-state tax planning, enterprise finance application implementation, QuickBooks setup, and IRS representation.',
      image: `${SITE_URL}/assets/images/abhishek-patel-portrait.jpg`,
      url: `${SITE_URL}/about`,
      worksFor: { '@id': ORGANIZATION_ID },
      alumniOf: [
        { '@type': 'CollegeOrUniversity', name: 'University of Hartford' },
        { '@type': 'CollegeOrUniversity', name: 'Eastern Connecticut State University' },
      ],
      hasCredential: {
        '@type': 'EducationalOccupationalCredential',
        credentialCategory: 'license',
        name: 'Certified Public Accountant (CPA) — State of Texas',
      },
      sameAs: [
        'https://www.linkedin.com/in/abhishek-patel-cpa-msat-81194823',
        'https://poplme.co/hash/xGXzN12v/1/s',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': WEBSITE_ID,
      url: SITE_URL,
      name: SITE_NAME,
      description:
        'Abhishek Patel, CPA, PLLC provides tax planning and preparation, QuickBooks setup, accounting support, payroll processing, account reconciliations, and IRS representation nationwide from Tomball, TX.',
      inLanguage: 'en-US',
      publisher: { '@id': ORGANIZATION_ID },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://cdnjs.cloudflare.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://cdnjs.cloudflare.com" />
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
          integrity="sha512-iecdLmaskl7CVkqkXNQ/ZH/XLlvWZOJyj7Yy7tcenmpD1ypASozpmT/E0iPtmFIB46ZmdtAc9eNBvH0H/ZpiBw=="
          crossOrigin="anonymous"
          referrerPolicy="no-referrer"
        />
        <link rel="alternate" type="text/plain" title="LLMs.txt" href="/llms.txt" />
        <link rel="alternate" type="text/plain" title="LLMs Full Reference" href="/llms-full.txt" />
        <JsonLd data={jsonLd} />
      </head>
      <body>
        <Header />
        <main id="main-content">{children}</main>
        <FloatingCalendly />
        <Footer />
      </body>
    </html>
  );
}
