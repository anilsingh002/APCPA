import type { Metadata } from 'next';
import ContactForm from '@/components/ContactForm';

export const metadata: Metadata = {
  title: 'Contact Us | Abhishek Patel, CPA, PLLC | Tomball, TX',
  description:
    'Contact Abhishek Patel, CPA. Call or Text (860) 984-2150, email apatel@apcpa.us, or visit 13314 Columbia Key Dr, Tomball, TX 77377. Schedule a free consultation today.',
  alternates: {
    canonical: '/contact',
  },
  openGraph: {
    title: 'Contact Abhishek Patel, CPA, PLLC',
    description:
      'Call or text (860) 984-2150, email apatel@apcpa.us, or schedule a free consultation online.',
    url: '/contact',
  },
};

export default function ContactPage() {
  return (
    <>
      {/* Banner */}
      <div
        className="page-banner"
        style={{
          background:
            "linear-gradient(rgba(15, 23, 42, 0.9), rgba(15, 23, 42, 0.85)), url('/assets/images/hero-nature.jpg') center/cover no-repeat",
        }}
      >
        <div className="container text-center">
          <span
            className="section-eyebrow"
            style={{ background: 'rgba(220, 38, 38, 0.25)', color: '#fca5a5' }}
          >
            Reach Out Today
          </span>
          <h1 className="page-banner-title">Contact Abhishek Patel, CPA</h1>
          <p style={{ color: '#cbd5e1', maxWidth: '750px', margin: '0 auto', fontSize: '1.2rem' }}>
            We are here to answer your questions, handle your taxes, and provide strategic financial support. Contact us
            directly via phone, text, email, or online scheduling.
          </p>
        </div>
      </div>

      {/* Contact & Booking Section */}
      <section className="section">
        <div className="container">
          <div className="contact-grid">
            {/* Contact Information */}
            <div className="contact-info-card">
              <span className="section-eyebrow">Get In Touch</span>
              <h2 style={{ fontSize: '2rem', color: 'var(--secondary)', marginBottom: '1.5rem' }}>
                Office &amp; Direct Contact
              </h2>

              <div className="contact-detail-row">
                <div className="contact-detail-icon">
                  <i className="fa-solid fa-phone"></i>
                </div>
                <div className="contact-detail-body">
                  <h4>Phone (Call or Text)</h4>
                  <p>
                    <a href="tel:+18609842150" style={{ fontSize: '1.35rem', color: 'var(--primary)' }}>
                      (860) 984-2150
                    </a>
                  </p>
                  <small style={{ color: 'var(--text-muted)' }}>Direct line. You can call or send an SMS text anytime.</small>
                </div>
              </div>

              <div className="contact-detail-row">
                <div className="contact-detail-icon">
                  <i className="fa-solid fa-envelope"></i>
                </div>
                <div className="contact-detail-body">
                  <h4>Email Address</h4>
                  <p>
                    <a href="mailto:apatel@apcpa.us">apatel@apcpa.us</a>
                  </p>
                  <small style={{ color: 'var(--text-muted)' }}>We promptly respond to all client emails.</small>
                </div>
              </div>

              <div className="contact-detail-row">
                <div className="contact-detail-icon">
                  <i className="fa-solid fa-location-dot"></i>
                </div>
                <div className="contact-detail-body">
                  <h4>Office Address</h4>
                  <p>
                    13314 Columbia Key Dr
                    <br />
                    Tomball, TX 77377
                  </p>
                  <small style={{ color: '#b91c1c', fontWeight: 700 }}>
                    * In-person meetings are by appointment only
                  </small>
                </div>
              </div>

              <div className="contact-detail-row">
                <div className="contact-detail-icon">
                  <i className="fa-solid fa-clock"></i>
                </div>
                <div className="contact-detail-body">
                  <h4>Business Hours</h4>
                  <p style={{ fontSize: '1.05rem', fontWeight: 600 }}>
                    Monday – Friday: 9:00 AM – 5:00 PM
                    <br />
                    Saturday – Sunday: 10:00 AM – 6:00 PM
                  </p>
                </div>
              </div>

              {/* Digital Card and Calendly Links */}
              <div
                style={{
                  marginTop: '2rem',
                  paddingTop: '2rem',
                  borderTop: '1px solid var(--border-light)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1rem',
                }}
              >
                <a
                  href="https://calendly.com/apcpaus/free-consultation"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-lg"
                  style={{ width: '100%' }}
                >
                  <i className="fa-regular fa-calendar-check"></i> Book Online Consultation (Calendly)
                </a>

                <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                  <a
                    href="https://poplme.co/hash/xGXzN12v/1/s"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline-red"
                    style={{ flex: 1, textAlign: 'center' }}
                  >
                    <i className="fa-solid fa-id-card"></i> Digital Business Card
                  </a>
                  <a
                    href="https://www.linkedin.com/in/abhishek-patel-cpa-msat-81194823"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline-red"
                    style={{ flex: 1, textAlign: 'center' }}
                  >
                    <i className="fa-brands fa-linkedin"></i> LinkedIn
                  </a>
                </div>
              </div>
            </div>

            {/* Inquiry Form */}
            <ContactForm variant="contact" />
          </div>
        </div>
      </section>
    </>
  );
}
