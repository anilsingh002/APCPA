import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Page Not Found | Abhishek Patel, CPA, PLLC',
  description:
    'The requested page could not be found. Return to Abhishek Patel, CPA, PLLC for tax preparation, accounting, and QuickBooks services.',
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <section className="section">
      <div className="container text-center" style={{ maxWidth: '680px' }}>
        <span className="section-eyebrow">404 — Page Not Found</span>
        <h1 className="section-title" style={{ marginTop: '0.5rem' }}>
          We Couldn&apos;t Find That Page
        </h1>
        <p className="section-subtitle" style={{ marginBottom: '2rem' }}>
          The page you are looking for may have been moved or does not exist. Explore our CPA services or contact our
          Tomball, TX office directly.
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link href="/" className="btn btn-primary">
            <i className="fa-solid fa-house" aria-hidden="true"></i> Return Home
          </Link>
          <Link href="/services" className="btn btn-outline-red">
            <i className="fa-solid fa-briefcase" aria-hidden="true"></i> Explore Services
          </Link>
          <Link href="/contact" className="btn btn-outline-red">
            <i className="fa-solid fa-phone" aria-hidden="true"></i> Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}
