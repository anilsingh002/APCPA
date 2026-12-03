import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-ribbon-top">
          <Link href="/" className="footer-brand">
            <img
              src="/assets/images/logo.png"
              alt="Abhishek Patel, CPA, PLLC Logo"
              width={384}
              height={384}
              loading="lazy"
              decoding="async"
              className="footer-brand-logo"
            />
            <span className="footer-brand-name">
              Abhishek Patel, <span style={{ color: '#ef4444' }}>CPA</span>, PLLC
            </span>
          </Link>

          <nav className="footer-ribbon-links" aria-label="Footer Navigation">
            <Link href="/">Home</Link>
            <Link href="/services">Services</Link>
            <Link href="/tax-center">Tax Center</Link>
            <Link href="/about">About Me</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/testimonials">Testimonials</Link>
            <a href="https://apcpa.imaginetime.com" target="_blank" rel="noopener noreferrer">
              <i className="fa-solid fa-lock text-red"></i> Client Portal
            </a>
          </nav>

          <div className="footer-ribbon-contact">
            <a href="tel:+18609842150">
              <i className="fa-solid fa-phone text-red"></i> (860) 984-2150
            </a>
            <a href="mailto:apatel@apcpa.us">
              <i className="fa-solid fa-envelope text-red"></i> apatel@apcpa.us
            </a>
            <a
              href="https://www.linkedin.com/in/abhishek-patel-cpa-msat-81194823"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="footer-social-icon"
            >
              <i className="fa-brands fa-linkedin-in"></i>
            </a>
            <a
              href="https://poplme.co/hash/xGXzN12v/1/s"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Digital Business Card"
              className="footer-social-icon"
            >
              <i className="fa-solid fa-id-card"></i>
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <div>
            &copy; 2026 Abhishek Patel, CPA, PLLC • 13314 Columbia Key Dr, Tomball, TX 77377 (By appointment only)
          </div>
          <div>Licensed in Texas • Serving Clients Remotely Nationwide</div>
        </div>
      </div>
    </footer>
  );
}
