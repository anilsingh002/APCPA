'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Footer() {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const isServices = pathname === '/services';

  if (isHome) {
    return (
      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            {/* Col 1: Brand & Bio */}
            <div className="footer-col">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
                <img
                  src="/assets/images/logo.png"
                  alt="Abhishek Patel CPA Logo"
                  style={{
                    height: '50px',
                    background: 'rgba(255,255,255,0.05)',
                    padding: '4px',
                    borderRadius: '4px',
                  }}
                />
                <div>
                  <div style={{ color: '#ffffff', fontWeight: 800, fontSize: '1.15rem', whiteSpace: 'nowrap' }}>
                    Abhishek Patel, <span style={{ color: '#ef4444' }}>CPA</span>, PLLC
                  </div>
                  <small
                    style={{
                      color: '#94a3b8',
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em',
                      fontSize: '0.75rem',
                    }}
                  >
                    Certified Public Accountant
                  </small>
                </div>
              </div>
              <p style={{ fontSize: '0.95rem', color: '#94a3b8', lineHeight: 1.6, marginBottom: '1.25rem' }}>
                Full-service tax, accounting, QuickBooks implementation, and business consulting firm. Dedicated to
                integrity, excellence, and proactive financial stewardship.
              </p>
              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <a
                  href="https://www.linkedin.com/in/abhishek-patel-cpa-msat-81194823"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    width: '38px',
                    height: '38px',
                    background: 'rgba(255,255,255,0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius: '50%',
                    color: '#fff',
                  }}
                >
                  <i className="fa-brands fa-linkedin-in"></i>
                </a>
                <a
                  href="https://poplme.co/hash/xGXzN12v/1/s"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    width: '38px',
                    height: '38px',
                    background: 'rgba(255,255,255,0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius: '50%',
                    color: '#fff',
                  }}
                >
                  <i className="fa-solid fa-id-card"></i>
                </a>
                <a
                  href="mailto:apatel@apcpa.us"
                  style={{
                    width: '38px',
                    height: '38px',
                    background: 'rgba(255,255,255,0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius: '50%',
                    color: '#fff',
                  }}
                >
                  <i className="fa-solid fa-envelope"></i>
                </a>
              </div>
            </div>

            {/* Col 2: Navigation Links */}
            <div className="footer-col">
              <h4>Quick Links</h4>
              <ul className="footer-links">
                <li>
                  <Link href="/">
                    <i className="fa-solid fa-chevron-right text-red"></i> Home
                  </Link>
                </li>
                <li>
                  <Link href="/services">
                    <i className="fa-solid fa-chevron-right text-red"></i> All Services
                  </Link>
                </li>
                <li>
                  <Link href="/tax-center">
                    <i className="fa-solid fa-chevron-right text-red"></i> Tax Deadlines &amp; Forms
                  </Link>
                </li>
                <li>
                  <Link href="/about">
                    <i className="fa-solid fa-chevron-right text-red"></i> About Abhishek Patel, CPA
                  </Link>
                </li>
                <li>
                  <Link href="/contact">
                    <i className="fa-solid fa-chevron-right text-red"></i> Contact &amp; Directions
                  </Link>
                </li>
                <li>
                  <Link href="/testimonials">
                    <i className="fa-solid fa-chevron-right text-red"></i> Testimonials
                  </Link>
                </li>
                <li>
                  <a href="https://apcpa.imaginetime.com" target="_blank" rel="noopener noreferrer">
                    <i className="fa-solid fa-lock text-red"></i> Client Portal Login
                  </a>
                </li>
              </ul>
            </div>

            {/* Col 3: Services */}
            <div className="footer-col">
              <h4>Services</h4>
              <ul className="footer-links">
                <li>
                  <Link href="/services#tax-preparation">Individual Tax (Form 1040)</Link>
                </li>
                <li>
                  <Link href="/services#tax-preparation">Business Returns (1065, 1120, 1120-S)</Link>
                </li>
                <li>
                  <Link href="/services#quickbooks">QuickBooks Setup &amp; Training</Link>
                </li>
                <li>
                  <Link href="/services#bookkeeping">General Ledger &amp; Bookkeeping</Link>
                </li>
                <li>
                  <Link href="/services#payroll">Payroll &amp; Account Reconciliations</Link>
                </li>
                <li>
                  <Link href="/services#irs-representation">IRS Notice &amp; Audit Resolution</Link>
                </li>
              </ul>
            </div>

            {/* Col 4: Contact & Office */}
            <div className="footer-col">
              <h4>Contact &amp; Office</h4>
              <p style={{ fontSize: '0.95rem', color: '#cbd5e1', marginBottom: '0.5rem' }}>
                <i className="fa-solid fa-location-dot text-red"></i> 13314 Columbia Key Dr
                <br />
                Tomball, TX 77377
              </p>
              <p style={{ fontSize: '0.85rem', color: '#ef4444', marginBottom: '0.75rem' }}>
                * In-person meeting by appointment only
              </p>
              <p style={{ fontSize: '0.95rem', color: '#cbd5e1', marginBottom: '0.5rem' }}>
                <i className="fa-solid fa-phone text-red"></i> Call or Text:{' '}
                <a href="tel:+18609842150" style={{ color: '#ffffff', fontWeight: 700 }}>
                  (860) 984-2150
                </a>
              </p>
              <p style={{ fontSize: '0.95rem', color: '#cbd5e1', marginBottom: '1.25rem' }}>
                <i className="fa-solid fa-envelope text-red"></i>{' '}
                <a href="mailto:apatel@apcpa.us" style={{ color: '#ffffff' }}>
                  apatel@apcpa.us
                </a>
              </p>
              <a
                href="https://apcpa.imaginetime.com"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-white"
                style={{ fontSize: '0.88rem', width: '100%', textAlign: 'center' }}
              >
                <i className="fa-solid fa-lock"></i> Client Portal Login
              </a>
            </div>
          </div>

          <div className="footer-bottom">
            <div>
              &copy; 2026 Abhishek Patel, CPA, PLLC. All Rights Reserved. Licensed Certified Public Accountant in the
              State of Texas.
            </div>
            <div>Serving Clients in TX, CA, WA, OR, AZ and Nationwide Remotely.</div>
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
              <img src="/assets/images/logo.png" alt="Abhishek Patel CPA Logo" style={{ height: '50px' }} />
              <div>
                <div style={{ color: '#ffffff', fontWeight: 800, fontSize: '1.15rem', whiteSpace: 'nowrap' }}>
                  Abhishek Patel, <span style={{ color: '#ef4444' }}>CPA</span>, PLLC
                </div>
                <small style={{ color: '#94a3b8', textTransform: 'uppercase', fontSize: '0.75rem' }}>
                  Certified Public Accountant
                </small>
              </div>
            </div>
            <p style={{ fontSize: '0.95rem', color: '#94a3b8', lineHeight: 1.6, marginBottom: '1.25rem' }}>
              Serving clients remotely nationwide from Tomball, TX. Professional tax preparation, QuickBooks
              implementation, and year-round business advisory.
            </p>
          </div>

          <div className="footer-col">
            <h4>Navigation</h4>
            <ul className="footer-links">
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <Link href="/services">Services</Link>
              </li>
              <li>
                <Link href="/tax-center">{isServices ? 'Tax Center & Due Dates' : 'Tax Center'}</Link>
              </li>
              <li>
                <Link href="/about">About Abhishek Patel, CPA</Link>
              </li>
              <li>
                <Link href="/contact">Contact Us</Link>
              </li>
              <li>
                <Link href="/testimonials">Testimonials</Link>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Client Tools</h4>
            <ul className="footer-links">
              <li>
                <a href="https://apcpa.imaginetime.com" target="_blank" rel="noopener noreferrer">
                  <i className="fa-solid fa-lock text-red"></i> Client Portal Login
                </a>
              </li>
              <li>
                <a href="https://calendly.com/apcpaus/free-consultation" target="_blank" rel="noopener noreferrer">
                  <i className="fa-regular fa-calendar text-red"></i> Schedule Consultation
                </a>
              </li>
              <li>
                <a href="https://poplme.co/hash/xGXzN12v/1/s" target="_blank" rel="noopener noreferrer">
                  <i className="fa-solid fa-id-card text-red"></i> Digital Business Card
                </a>
              </li>
              <li>
                <Link href="/tax-center#deadlines">
                  <i className="fa-regular fa-clock text-red"></i> Tax Deadlines
                </Link>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Contact &amp; Office</h4>
            <p style={{ fontSize: '0.95rem', color: '#cbd5e1', marginBottom: '0.5rem' }}>
              <i className="fa-solid fa-location-dot text-red"></i> 13314 Columbia Key Dr
              <br />
              Tomball, TX 77377
            </p>
            <p style={{ fontSize: '0.85rem', color: '#ef4444', marginBottom: '0.75rem' }}>
              * In-person meeting by appointment only
            </p>
            <p style={{ fontSize: '0.95rem', color: '#cbd5e1', marginBottom: '0.5rem' }}>
              <i className="fa-solid fa-phone text-red"></i> Call or Text:{' '}
              <a href="tel:+18609842150" style={{ color: '#ffffff', fontWeight: 700 }}>
                (860) 984-2150
              </a>
            </p>
            <p style={{ fontSize: '0.95rem', color: '#cbd5e1', marginBottom: '1.25rem' }}>
              <i className="fa-solid fa-envelope text-red"></i>{' '}
              <a href="mailto:apatel@apcpa.us" style={{ color: '#ffffff' }}>
                apatel@apcpa.us
              </a>
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <div>&copy; 2026 Abhishek Patel, CPA, PLLC. Licensed in the State of Texas.</div>
          <div>Serving Clients in TX, CA, WA, OR, AZ and Remotely Across the US.</div>
        </div>
      </div>
    </footer>
  );
}
