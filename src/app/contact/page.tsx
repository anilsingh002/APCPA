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
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', marginTop: '0.25rem' }}>
                    <small style={{ color: '#b91c1c', fontWeight: 700 }}>
                      * In-person meetings are by appointment only
                    </small>
                    <a
                      href="https://www.google.com/maps/dir/?api=1&destination=13314+Columbia+Key+Dr,+Tomball,+TX+77377"
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ fontSize: '0.92rem', color: 'var(--primary)', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
                    >
                      <i className="fa-solid fa-diamond-turn-right"></i> Get Google Maps Directions
                    </a>
                  </div>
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

          {/* Google Map & Directions */}
          <div
            style={{
              marginTop: '3.5rem',
              background: 'var(--bg-card)',
              borderRadius: 'var(--radius-lg)',
              border: '1px solid var(--border-light)',
              boxShadow: 'var(--shadow-lg)',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                padding: '1.75rem 2rem',
                borderBottom: '1px solid var(--border-light)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '1rem',
              }}
            >
              <div>
                <span className="section-eyebrow" style={{ marginBottom: '0.35rem' }}>
                  Map &amp; Directions
                </span>
                <h2 style={{ fontSize: '1.5rem', color: 'var(--text-main)', margin: 0 }}>
                  13314 Columbia Key Dr, Tomball, TX 77377
                </h2>
                <p style={{ fontSize: '0.95rem', margin: '0.25rem 0 0', color: 'var(--text-muted)' }}>
                  Greater Houston Area • In-person meetings by appointment only
                </p>
              </div>
              <a
                href="https://www.google.com/maps/dir/?api=1&destination=13314+Columbia+Key+Dr,+Tomball,+TX+77377"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <i className="fa-solid fa-diamond-turn-right"></i> Get Directions on Google Maps
              </a>
            </div>
            <div style={{ width: '100%', height: '380px' }}>
              <iframe
                title="Google Map and directions to Abhishek Patel, CPA, PLLC at 13314 Columbia Key Dr, Tomball, TX 77377"
                src="https://maps.google.com/maps?q=13314+Columbia+Key+Dr,+Tomball,+TX+77377&t=&z=14&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="380"
                style={{ border: 0, display: 'block' }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
