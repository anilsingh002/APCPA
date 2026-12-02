import type { Metadata } from 'next';
import ServicesList from '@/components/ServicesList';

export const metadata: Metadata = {
  title: 'Services | Abhishek Patel, CPA, PLLC | Tax Preparation, QuickBooks & Accounting',
  description:
    'Explore full-service tax preparation (Forms 1040, 1065, 1120, 1120-S, 1041, 706, 990), QuickBooks setup, bookkeeping, payroll, and IRS representation.',
};

export default function ServicesPage() {
  return (
    <>
      {/* Page Banner */}
      <div
        style={{
          background:
            "linear-gradient(rgba(15, 23, 42, 0.88), rgba(15, 23, 42, 0.85)), url('/assets/images/banner-mountains.jpg') center/cover no-repeat",
          padding: '4.5rem 0',
          color: '#ffffff',
        }}
      >
        <div className="container text-center">
          <span
            className="section-eyebrow"
            style={{ background: 'rgba(220, 38, 38, 0.25)', color: '#fca5a5' }}
          >
            Our Capabilities
          </span>
          <h1 style={{ fontSize: '3rem', color: '#ffffff', marginBottom: '1rem' }}>Comprehensive CPA Services</h1>
          <p style={{ color: '#cbd5e1', maxWidth: '750px', margin: '0 auto', fontSize: '1.2rem' }}>
            From individual tax returns to complex corporate entities, QuickBooks implementations, and IRS defense, we
            provide meticulous, personalized financial solutions.
          </p>
        </div>
      </div>

      <ServicesList />
    </>
  );
}
