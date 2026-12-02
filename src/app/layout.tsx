import type { Metadata } from 'next';
import TopBar from '@/components/TopBar';
import Header from '@/components/Header';
import FloatingCalendly from '@/components/FloatingCalendly';
import Footer from '@/components/Footer';
import './globals.css';

export const metadata: Metadata = {
  title: 'Abhishek Patel, CPA, PLLC | Tax Preparation, Accounting & QuickBooks Services | Tomball, TX',
  description:
    'Abhishek Patel, CPA, PLLC provides expert tax preparation, IRS representation, QuickBooks setup, and accounting services. Serving clients remotely nationwide from Tomball, TX.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800&family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
        />
      </head>
      <body>
        <TopBar />
        <Header />
        {children}
        <FloatingCalendly />
        <Footer />
      </body>
    </html>
  );
}
