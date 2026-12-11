import JsonLd from '@/components/JsonLd';
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildPageMetadata,
  ORGANIZATION_ID,
  SITE_URL,
  WEBSITE_ID,
} from '@/lib/seo';

export const metadata = buildPageMetadata({
  title: 'Contact Us | Abhishek Patel, CPA, PLLC | Tomball, TX',
  description:
    'Contact Abhishek Patel, CPA. Call or Text (860) 984-2150, email apatel@apcpa.us, or visit 13314 Columbia Key Dr, Tomball, TX 77377. Schedule a free consultation today.',
  path: '/contact',
  keywords: [
    'Contact Abhishek Patel CPA',
    'Tomball TX CPA Office',
    '860-984-2150 CPA',
    'apatel@apcpa.us',
    'CPA Near The Woodlands Cypress Spring',
  ],
  ogTitle: 'Contact Abhishek Patel, CPA, PLLC',
  ogDescription:
    'Call or text (860) 984-2150, email apatel@apcpa.us, or schedule a free consultation online.',
});

const contactJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ContactPage',
      '@id': `${SITE_URL}/contact/#webpage`,
      url: `${SITE_URL}/contact`,
      name: 'Contact Abhishek Patel, CPA | Abhishek Patel, CPA, PLLC',
      description:
        'Call or text (860) 984-2150, email apatel@apcpa.us, or visit 13314 Columbia Key Dr, Tomball, TX 77377 by appointment. Business hours are in Central Standard Time (CST).',
      isPartOf: { '@id': WEBSITE_ID },
      mainEntity: { '@id': ORGANIZATION_ID },
      inLanguage: 'en-US',
    },
    buildBreadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: 'Contact', path: '/contact' },
    ]),
    buildFaqJsonLd('/contact', [
      {
        question: 'What are the business hours and time zone for Abhishek Patel, CPA, PLLC?',
        answer:
          'Business hours in Central Standard Time (CST) are Monday through Friday 9:00 AM – 5:00 PM CST and Saturday through Sunday 10:00 AM – 6:00 PM CST.',
      },
      {
        question: 'How can I contact or meet with Abhishek Patel, CPA?',
        answer:
          'You can call or text (860) 984-2150, email apatel@apcpa.us, or schedule a free consultation online via Calendly. In-person meetings at 13314 Columbia Key Dr, Tomball, TX 77377 are by appointment only.',
      },
    ]),
  ],
};

export default function ContactPage() {
  return (
    <>
      <JsonLd data={contactJsonLd} />
      {/* Banner */}
      <div className="page-banner page-banner--hero">
        <div className="container text-center">
          <span
            className="section-eyebrow"
            style={{ background: 'rgba(220, 38, 38, 0.25)', color: '#fca5a5' }}
          >
            Reach Out Today
          </span>
          <h1 className="page-banner-title">Contact Abhishek Patel, CPA</h1>
          <p style={{ color: '#cbd5e1', maxWidth: '750px', margin: '0 auto', fontSize: '1.2rem' }}>
            We are here to answer your questions, handle your taxes, and give you strategic support for smarter business
            decisions. Contact us directly via phone, text, email, or online scheduling.
          </p>
        </div>
      </div>

      {/* Contact & Booking Section */}
      <section className="section">
        <div className="container">
          {/* Contact Information */}
          <div className="contact-info-card">
            <div style={{ marginBottom: '2rem' }}>
              <h2 style={{ fontSize: '2rem', color: 'var(--secondary)', margin: 0 }}>
                Office &amp; Direct Contact
              </h2>
            </div>

            <div className="contact-details-grid">
              <div className="contact-detail-row">
                <div className="contact-detail-icon">
                  <i className="fa-solid fa-phone" aria-hidden="true"></i>
                </div>
                <div className="contact-detail-body">
                  <h3>Phone (Call or Text)</h3>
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
                  <i className="fa-solid fa-envelope" aria-hidden="true"></i>
                </div>
                <div className="contact-detail-body">
                  <h3>Email Address</h3>
                  <p>
                    <a href="mailto:apatel@apcpa.us">apatel@apcpa.us</a>
                  </p>
                  <small style={{ color: 'var(--text-muted)' }}>We promptly respond to all client emails.</small>
                </div>
              </div>

              <div className="contact-detail-row">
                <div className="contact-detail-icon">
                  <i className="fa-solid fa-location-dot" aria-hidden="true"></i>
                </div>
                <div className="contact-detail-body">
                  <h3>Office Address</h3>
                  <p>
                    13314 Columbia Key Dr
                    <br />
                    Tomball, TX 77377
                  </p>
                  <div style={{ marginTop: '0.25rem' }}>
                    <small style={{ color: '#b91c1c', fontWeight: 700 }}>
                      * In-person meetings are by appointment only
                    </small>
                  </div>
                </div>
              </div>

              <div className="contact-detail-row">
                <div className="contact-detail-icon">
                  <i className="fa-solid fa-clock" aria-hidden="true"></i>
                </div>
                <div className="contact-detail-body">
                  <h3>Business Hours (Time Zone - CST)</h3>
                  <p style={{ fontSize: '1.05rem', fontWeight: 600 }}>
                    Monday – Friday: 9:00 AM – 5:00 PM
                    <br />
                    Saturday – Sunday: 10:00 AM – 6:00 PM
                  </p>
                </div>
              </div>
            </div>

            {/* Digital Card and LinkedIn Links */}
            <div className="contact-actions-row">
              <a
                href="https://poplme.co/hash/xGXzN12v/1/s"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-red btn-lg"
              >
                <i className="fa-solid fa-id-card" aria-hidden="true"></i> Digital Business Card
              </a>

              <a
                href="https://www.linkedin.com/in/abhishek-patel-cpa-msat-81194823"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-red btn-lg"
              >
                <i className="fa-brands fa-linkedin" aria-hidden="true"></i> LinkedIn
              </a>
            </div>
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
            <div className="contact-map-header">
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
                <i className="fa-solid fa-diamond-turn-right" aria-hidden="true"></i> Get Directions on Google Maps
              </a>
            </div>
            <div className="contact-map-frame">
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
