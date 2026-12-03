import type { Metadata, Viewport } from 'next';
import { Outfit, Inter } from 'next/font/google';
import TopBar from '@/components/TopBar';
import Header from '@/components/Header';
import FloatingCalendly from '@/components/FloatingCalendly';
import Footer from '@/components/Footer';
import './globals.css';

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-outfit',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://apcpa.us';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#b91c1c',
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Abhishek Patel, CPA, PLLC | Tax Preparation, Accounting & QuickBooks Services | Tomball, TX',
    template: '%s',
  },
  description:
    'Abhishek Patel, CPA, PLLC provides expert tax preparation (Forms 1040, 1065, 1120, 1120-S), IRS representation, QuickBooks setup, payroll, and accounting services remotely nationwide from Tomball, TX.',
  keywords: [
    'Abhishek Patel CPA',
    'APCPA',
    'CPA Tomball TX',
    'Certified Public Accountant Tomball',
    'Tax Preparation Houston',
    'Small Business CPA Texas',
    'QuickBooks Setup Specialist',
    'IRS Representation CPA',
    'Form 1040 1065 1120S Tax Preparer',
    'Remote CPA Nationwide',
    'Bookkeeping Payroll Tomball TX',
  ],
  authors: [{ name: 'Abhishek Patel, CPA, MSAT' }],
  creator: 'Abhishek Patel, CPA, PLLC',
  publisher: 'Abhishek Patel, CPA, PLLC',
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
    icon: '/assets/images/logo.png',
    apple: '/assets/images/logo.png',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    siteName: 'Abhishek Patel, CPA, PLLC',
    title: 'Abhishek Patel, CPA, PLLC | Tax Preparation, Accounting & QuickBooks Services',
    description:
      'Licensed Texas CPA providing proactive tax preparation, IRS representation, QuickBooks setup, and accounting services remotely nationwide from Tomball, TX.',
    images: [
      {
        url: '/assets/images/hero-nature.jpg',
        width: 1920,
        height: 1281,
        alt: 'Abhishek Patel, CPA, PLLC — Tax & Accounting Services Nationwide',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Abhishek Patel, CPA, PLLC | Tax, Accounting & QuickBooks CPA',
    description:
      'Expert tax preparation, QuickBooks setup, payroll, and IRS representation remotely nationwide from Tomball, TX.',
    images: ['/assets/images/hero-nature.jpg'],
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'AccountingService',
  name: 'Abhishek Patel, CPA, PLLC',
  url: siteUrl,
  logo: `${siteUrl}/assets/images/logo.png`,
  image: `${siteUrl}/assets/images/abhishek-patel-portrait.jpg`,
  description:
    'Full-service Certified Public Accountant firm in Tomball, TX providing individual and business tax preparation, QuickBooks setup, bookkeeping, payroll, business formation, and IRS representation remotely nationwide.',
  telephone: '+1-860-984-2150',
  email: 'apatel@apcpa.us',
  priceRange: '$$',
  founder: {
    '@type': 'Person',
    name: 'Abhishek Patel',
    jobTitle: 'Certified Public Accountant (CPA)',
    alumniOf: ['University of Hartford', 'Eastern Connecticut State University'],
  },
  address: {
    '@type': 'PostalAddress',
    streetAddress: '13314 Columbia Key Dr',
    addressLocality: 'Tomball',
    addressRegion: 'TX',
    postalCode: '77377',
    addressCountry: 'US',
  },
  areaServed: [
    { '@type': 'State', name: 'Texas' },
    { '@type': 'State', name: 'California' },
    { '@type': 'State', name: 'Washington' },
    { '@type': 'State', name: 'Oregon' },
    { '@type': 'State', name: 'Arizona' },
    { '@type': 'Country', name: 'United States' },
  ],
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
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${inter.variable}`}>
      <head>
        <link rel="preconnect" href="https://cdnjs.cloudflare.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://cdnjs.cloudflare.com" />
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
          crossOrigin="anonymous"
          referrerPolicy="no-referrer"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <TopBar />
        <Header />
        <main>{children}</main>
        <FloatingCalendly />
        <Footer />
      </body>
    </html>
  );
}
