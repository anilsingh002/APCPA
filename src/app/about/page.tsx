import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Me | Abhishek Patel, CPA, PLLC | Certified Public Accountant',
  description:
    "Meet Abhishek Patel, CPA. Licensed Texas CPA with over 12 years experience, Master's in Accounting & Taxation (MSAT), specializing in tax, QuickBooks, and business advisory.",
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    title: 'About Abhishek Patel, CPA | Abhishek Patel, CPA, PLLC',
    description:
      'Licensed Texas CPA (MSAT, University of Hartford) with 12+ years of experience serving clients in Tomball, TX and nationwide.',
    url: '/about',
    images: [
      {
        url: '/assets/images/abhishek-patel-portrait.jpg',
        width: 678,
        height: 842,
        alt: 'Abhishek Patel, CPA, Founder of Abhishek Patel, CPA, PLLC',
      },
    ],
  },
};

export default function AboutPage() {
  return (
    <>
      {/* Banner */}
      <div
        className="page-banner"
        style={{
          background:
            "linear-gradient(rgba(15, 23, 42, 0.88), rgba(15, 23, 42, 0.85)), url('/assets/images/nature-scenery.jpg') center/cover no-repeat",
        }}
      >
        <div className="container text-center">
          <span
            className="section-eyebrow"
            style={{ background: 'rgba(220, 38, 38, 0.25)', color: '#fca5a5' }}
          >
            Background &amp; Values
          </span>
          <h1 className="page-banner-title">About Abhishek Patel, CPA</h1>
          <p style={{ color: '#cbd5e1', maxWidth: '750px', margin: '0 auto', fontSize: '1.2rem' }}>
            Dedicated to delivering technical accounting excellence, rigorous integrity, and approachable personal
            service to every individual and business we advise.
          </p>
        </div>
      </div>

      {/* Bio Section */}
      <section className="section">
        <div className="container">
          <div className="about-preview-grid" style={{ alignItems: 'flex-start' }}>
            <div>
              <div className="about-image-wrapper">
                <div className="about-image-accent"></div>
                <img
                  src="/assets/images/abhishek-patel.jpg"
                  alt="Scan QR code for Abhishek Patel, CPA Digital Business Card"
                  width={555}
                  height={555}
                  loading="lazy"
                  decoding="async"
                  className="about-photo"
                  style={{ maxWidth: '100%' }}
                />
              </div>

              {/* Quick Contact Box below photo */}
              <div
                style={{
                  marginTop: '3rem',
                  background: 'var(--bg-alt)',
                  padding: '2rem',
                  borderRadius: 'var(--radius-lg)',
                  border: '1px solid var(--border-light)',
                }}
              >
                <h4 style={{ fontSize: '1.2rem', color: 'var(--secondary)', marginBottom: '1rem' }}>Direct Contact</h4>
                <p style={{ fontSize: '1rem', marginBottom: '0.5rem' }}>
                  <i className="fa-solid fa-phone text-red"></i> <strong>Call / Text:</strong>{' '}
                  <a href="tel:+18609842150">(860) 984-2150</a>
                </p>
                <p style={{ fontSize: '1rem', marginBottom: '0.5rem' }}>
                  <i className="fa-solid fa-envelope text-red"></i> <strong>Email:</strong>{' '}
                  <a href="mailto:apatel@apcpa.us">apatel@apcpa.us</a>
                </p>
                <p style={{ fontSize: '1rem', marginBottom: '1rem' }}>
                  <i className="fa-solid fa-location-dot text-red"></i> 13314 Columbia Key Dr, Tomball, TX 77377
                </p>
                <a
                  href="https://calendly.com/apcpaus/free-consultation"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                  style={{ width: '100%' }}
                >
                  <i className="fa-regular fa-calendar-check"></i> Book Consultation
                </a>
              </div>

              {/* Abhishek Patel Portrait below Book Consultation */}
              <div style={{ marginTop: '2.5rem' }}>
                <img
                  src="/assets/images/abhishek-patel-portrait.jpg"
                  alt="Abhishek Patel, CPA, Founder of Abhishek Patel, CPA, PLLC in Tomball, TX"
                  width={678}
                  height={842}
                  loading="lazy"
                  decoding="async"
                  className="about-photo"
                  style={{ maxWidth: '100%' }}
                />
              </div>
            </div>

            <div>
              <span className="section-eyebrow">Professional Biography</span>
              <h2 className="section-title">Serving With Integrity &amp; Excellence</h2>

              <p style={{ marginBottom: '1.25rem' }}>
                I am a <strong>Certified Public Accountant (CPA)</strong> licensed in the State of Texas with{' '}
                <strong>over 12 years of extensive experience</strong> in financial accounting, corporate analysis,
                multi-state tax planning, and enterprise finance application implementation.
              </p>

              <p style={{ marginBottom: '1.25rem' }}>
                My academic foundation began at <strong>Eastern Connecticut State University</strong>, where I earned my
                Bachelor’s degree in Accounting with a minor in Mathematics. I further advanced my technical tax knowledge
                by obtaining a Master’s degree in Accounting &amp; Taxation (MSAT) from the prestigious{' '}
                <strong>University of Hartford</strong>.
              </p>

              <p style={{ marginBottom: '1.5rem' }}>
                Throughout my career, I have managed complex general ledger environments, led software migrations
                including Intuit QuickBooks configurations, and steered small businesses and high-net-worth individuals
                through multi-state tax compliance and IRS problem resolution.
              </p>

              <h3 style={{ fontSize: '1.4rem', color: 'var(--secondary)', marginTop: '2rem', marginBottom: '1rem' }}>
                Personal Roots &amp; Community Life
              </h3>

              <p style={{ marginBottom: '1.25rem' }}>
                I currently reside in <strong>Tomball (Greater Houston area), Texas</strong> with my beautiful wife and
                two wonderful kids. As an active family, we love traveling across the world, exploring the outdoors, and
                engaging in sports.
              </p>

              <p style={{ marginBottom: '2rem' }}>
                Living and working from Tomball allows me to serve clients locally throughout Tomball, The Woodlands,
                Spring, Cypress, Magnolia, Katy, and Greater Houston, while leveraging modern virtual technology to
                seamlessly advise clients across <strong>Texas, California, Washington, Oregon, Arizona</strong>, and
                nationwide.
              </p>

              <h3 style={{ fontSize: '1.4rem', color: 'var(--secondary)', marginBottom: '1rem' }}>
                The Principles That Guide My Practice
              </h3>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1rem', marginBottom: '2.5rem' }}>
                <div
                  style={{
                    display: 'flex',
                    gap: '1rem',
                    background: 'var(--bg-card)',
                    padding: '1.25rem',
                    borderRadius: 'var(--radius-md)',
                    borderLeft: '4px solid var(--primary)',
                    boxShadow: 'var(--shadow-sm)',
                  }}
                >
                  <div style={{ fontSize: '1.5rem', color: 'var(--primary)' }}>
                    <i className="fa-solid fa-handshake"></i>
                  </div>
                  <div>
                    <h4 style={{ fontSize: '1.15rem', color: 'var(--secondary)', marginBottom: '0.25rem' }}>
                      Uncompromising Integrity
                    </h4>
                    <p style={{ fontSize: '0.95rem', margin: 0 }}>
                      We hold ourselves to the highest ethical and professional standards established by the Texas State
                      Board of Public Accountancy and the AICPA.
                    </p>
                  </div>
                </div>

                <div
                  style={{
                    display: 'flex',
                    gap: '1rem',
                    background: 'var(--bg-card)',
                    padding: '1.25rem',
                    borderRadius: 'var(--radius-md)',
                    borderLeft: '4px solid var(--primary)',
                    boxShadow: 'var(--shadow-sm)',
                  }}
                >
                  <div style={{ fontSize: '1.5rem', color: 'var(--primary)' }}>
                    <i className="fa-solid fa-bullseye"></i>
                  </div>
                  <div>
                    <h4 style={{ fontSize: '1.15rem', color: 'var(--secondary)', marginBottom: '0.25rem' }}>
                      Excellence in Execution
                    </h4>
                    <p style={{ fontSize: '0.95rem', margin: 0 }}>
                      Every tax calculation, schedule, and reconciliation is verified for accuracy so you can file with
                      complete peace of mind.
                    </p>
                  </div>
                </div>

                <div
                  style={{
                    display: 'flex',
                    gap: '1rem',
                    background: 'var(--bg-card)',
                    padding: '1.25rem',
                    borderRadius: 'var(--radius-md)',
                    borderLeft: '4px solid var(--primary)',
                    boxShadow: 'var(--shadow-sm)',
                  }}
                >
                  <div style={{ fontSize: '1.5rem', color: 'var(--primary)' }}>
                    <i className="fa-solid fa-user-check"></i>
                  </div>
                  <div>
                    <h4 style={{ fontSize: '1.15rem', color: 'var(--secondary)', marginBottom: '0.25rem' }}>
                      Direct, Responsive Communication
                    </h4>
                    <p style={{ fontSize: '0.95rem', margin: 0 }}>
                      You have direct access to your CPA via call, text, email, or video meet. When you have an urgent
                      question, you get a timely, authoritative answer.
                    </p>
                  </div>
                </div>
              </div>

              <a
                href="https://calendly.com/apcpaus/free-consultation"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-lg"
              >
                <i className="fa-regular fa-calendar-check"></i> Schedule Free Consultation with Abhishek Patel
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
