import Link from 'next/link';
import TypingText from '@/components/TypingText';
import TaxCountdown from '@/components/TaxCountdown';
import ContactForm from '@/components/ContactForm';

export default function HomePage() {
  return (
    <>
      {/* =================================================================
           HERO BANNER - THE BIG PICTURE
           ================================================================= */}
      <section className="hero-banner">
        <div className="container">
          <div className="hero-content">
            <div className="hero-tagline-badge">
              <i className="fa-solid fa-certificate text-red"></i> Licensed Texas CPA • Nationwide Virtual Services
            </div>

            <h1 className="hero-title">
              Expert Tax &amp; Accounting for <span className="highlight-red">Your Peace of Mind</span>
            </h1>

            <TypingText />

            <p className="hero-subtitle">
              From complex business returns to proactive year-round tax planning and QuickBooks implementation, we
              deliver personalized financial guidance that saves you money and eliminates tax stress.
            </p>

            <div className="hero-cta-group">
              <a
                href="https://calendly.com/apcpaus/free-consultation"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-lg"
              >
                <i className="fa-regular fa-calendar-days"></i> Schedule A Free Consultation
              </a>

              <a href="tel:+18609842150" className="hero-phone-callout">
                <div className="hero-phone-icon">
                  <i className="fa-solid fa-phone"></i>
                </div>
                <div className="hero-phone-text">
                  <span className="hero-phone-sub">Call or Text Anytime</span>
                  <span className="hero-phone-num">(860) 984-2150</span>
                </div>
              </a>
            </div>

            <div className="hero-trust-chips">
              <span className="trust-chip">
                <i className="fa-solid fa-shield-halved"></i> 12+ Years Accounting Experience
              </span>
              <span className="trust-chip">
                <i className="fa-solid fa-graduation-cap"></i> MS in Accounting &amp; Taxation
              </span>
              <span className="trust-chip">
                <i className="fa-solid fa-laptop-code"></i> QuickBooks Setup Specialist
              </span>
              <span className="trust-chip">
                <i className="fa-solid fa-lock"></i> 256-Bit Encrypted Client Portal
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
           DYNAMIC TAX DEADLINE RIBBON & COUNTDOWN
           ================================================================= */}
      <TaxCountdown />

      {/* =================================================================
           CORE SERVICES SECTION
           ================================================================= */}
      <section className="section section-alt" id="services">
        <div className="container">
          <div className="section-header text-center">
            <span className="section-eyebrow">Comprehensive Financial Solutions</span>
            <h2 className="section-title">Built For Small Businesses &amp; Individuals</h2>
            <p className="section-subtitle">
              Clear, accurate, and strategic tax and accounting services designed to protect your assets, ensure
              compliance, and maximize your cash flow.
            </p>
          </div>

          <div className="services-grid">
            {/* Service 1: Tax Preparation & Planning */}
            <div className="service-card">
              <div className="service-icon-box">
                <i className="fa-solid fa-file-invoice-dollar"></i>
              </div>
              <h3 className="service-title">Tax Preparation &amp; Planning</h3>
              <p className="service-desc">
                Complete federal and multi-state tax return preparation and proactive strategy to minimize your tax
                liability before deadlines arrive.
              </p>
              <ul className="service-features-list">
                <li>
                  <i className="fa-solid fa-check-circle"></i> Individual Returns (IRS Form 1040)
                </li>
                <li>
                  <i className="fa-solid fa-check-circle"></i> Partnerships &amp; LLCs (IRS Form 1065)
                </li>
                <li>
                  <i className="fa-solid fa-check-circle"></i> S-Corporations (IRS Form 1120-S)
                </li>
                <li>
                  <i className="fa-solid fa-check-circle"></i> C-Corporations (IRS Form 1120)
                </li>
                <li>
                  <i className="fa-solid fa-check-circle"></i> Trusts (1041), Estates (706) &amp; Gifts (709)
                </li>
              </ul>
              <Link href="/services#tax-preparation" className="service-link">
                Explore Tax Services <i className="fa-solid fa-chevron-right"></i>
              </Link>
            </div>

            {/* Service 2: QuickBooks Setup & Software Implementation */}
            <div className="service-card">
              <div className="service-icon-box">
                <i className="fa-solid fa-laptop-code"></i>
              </div>
              <h3 className="service-title">QuickBooks &amp; Systems Implementation</h3>
              <p className="service-desc">
                Full-cycle configuration of Intuit QuickBooks. We set up your business general ledger, customize chart
                of accounts, and build streamlined workflows.
              </p>
              <ul className="service-features-list">
                <li>
                  <i className="fa-solid fa-check-circle"></i> QuickBooks Online &amp; Desktop Setup
                </li>
                <li>
                  <i className="fa-solid fa-check-circle"></i> General Ledger &amp; Chart of Accounts
                </li>
                <li>
                  <i className="fa-solid fa-check-circle"></i> Workflow Automation &amp; Invoicing
                </li>
                <li>
                  <i className="fa-solid fa-check-circle"></i> Financial App &amp; Bank Integrations
                </li>
                <li>
                  <i className="fa-solid fa-check-circle"></i> 1-on-1 Client Training &amp; Ongoing Help
                </li>
              </ul>
              <Link href="/services#quickbooks" className="service-link">
                Learn About QuickBooks <i className="fa-solid fa-chevron-right"></i>
              </Link>
            </div>

            {/* Service 3: Accounting & Bookkeeping Support */}
            <div className="service-card">
              <div className="service-icon-box">
                <i className="fa-solid fa-calculator"></i>
              </div>
              <h3 className="service-title">Accounting, Bookkeeping &amp; Write-up</h3>
              <p className="service-desc">
                Accurate, reliable bookkeeping and financial write-up so you always know where your business stands
                without spending hours on paperwork.
              </p>
              <ul className="service-features-list">
                <li>
                  <i className="fa-solid fa-check-circle"></i> Monthly &amp; Quarterly Bookkeeping
                </li>
                <li>
                  <i className="fa-solid fa-check-circle"></i> Financial Statements (P&amp;L, Balance Sheet)
                </li>
                <li>
                  <i className="fa-solid fa-check-circle"></i> Cash Flow Analysis &amp; Budgeting
                </li>
                <li>
                  <i className="fa-solid fa-check-circle"></i> General Ledger Maintenance
                </li>
                <li>
                  <i className="fa-solid fa-check-circle"></i> Year-End Tax-Ready Books
                </li>
              </ul>
              <Link href="/services#bookkeeping" className="service-link">
                Explore Bookkeeping <i className="fa-solid fa-chevron-right"></i>
              </Link>
            </div>

            {/* Service 4: Payroll & Account Reconciliations */}
            <div className="service-card">
              <div className="service-icon-box">
                <i className="fa-solid fa-money-check-dollar"></i>
              </div>
              <h3 className="service-title">Payroll &amp; Account Reconciliations</h3>
              <p className="service-desc">
                Independent, dedicated payroll processing and meticulous reconciliations of bank and credit card
                accounts to prevent discrepancies and fraud.
              </p>
              <ul className="service-features-list">
                <li>
                  <i className="fa-solid fa-check-circle"></i> On-Time Payroll Processing &amp; Direct Deposit
                </li>
                <li>
                  <i className="fa-solid fa-check-circle"></i> Payroll Tax Filings (941, 940, State)
                </li>
                <li>
                  <i className="fa-solid fa-check-circle"></i> Bank &amp; Credit Card Reconciliations
                </li>
                <li>
                  <i className="fa-solid fa-check-circle"></i> Accounts Payable &amp; Vendor Management
                </li>
                <li>
                  <i className="fa-solid fa-check-circle"></i> 1099 &amp; W-2 Year-End Filings
                </li>
              </ul>
              <Link href="/services#payroll" className="service-link">
                Explore Payroll Support <i className="fa-solid fa-chevron-right"></i>
              </Link>
            </div>

            {/* Service 5: IRS Representation & Problem Resolution */}
            <div className="service-card">
              <div className="service-icon-box">
                <i className="fa-solid fa-shield-halved"></i>
              </div>
              <h3 className="service-title">IRS Representation &amp; Tax Relief</h3>
              <p className="service-desc">
                Received an IRS notice or audit inquiry? As a licensed CPA, Abhishek Patel provides authoritative
                defense and representation before the IRS.
              </p>
              <ul className="service-features-list">
                <li>
                  <i className="fa-solid fa-check-circle"></i> IRS Audit Representation &amp; Defense
                </li>
                <li>
                  <i className="fa-solid fa-check-circle"></i> Penalty Abatement Requests
                </li>
                <li>
                  <i className="fa-solid fa-check-circle"></i> Unfiled Prior Year Returns
                </li>
                <li>
                  <i className="fa-solid fa-check-circle"></i> IRS Notice &amp; Letter Resolution
                </li>
                <li>
                  <i className="fa-solid fa-check-circle"></i> Installment Agreements &amp; Settlements
                </li>
              </ul>
              <Link href="/services#irs-representation" className="service-link">
                Explore IRS Relief <i className="fa-solid fa-chevron-right"></i>
              </Link>
            </div>

            {/* Service 6: Business Formations & Strategic Advisory */}
            <div className="service-card">
              <div className="service-icon-box">
                <i className="fa-solid fa-chart-line"></i>
              </div>
              <h3 className="service-title">Business Formations &amp; Advisory</h3>
              <p className="service-desc">
                Starting a business? Choosing between Sole Proprietorship, LLC, S-Corp, or C-Corp significantly
                impacts your tax bill. We guide you every step.
              </p>
              <ul className="service-features-list">
                <li>
                  <i className="fa-solid fa-check-circle"></i> LLC, S-Corp &amp; C-Corp Formation
                </li>
                <li>
                  <i className="fa-solid fa-check-circle"></i> Federal EIN &amp; State Tax ID Registration
                </li>
                <li>
                  <i className="fa-solid fa-check-circle"></i> Entity Classification Election (Form 2553)
                </li>
                <li>
                  <i className="fa-solid fa-check-circle"></i> Financial Systems Architecture
                </li>
                <li>
                  <i className="fa-solid fa-check-circle"></i> Strategic Growth Advisory
                </li>
              </ul>
              <Link href="/services#business-formations" className="service-link">
                Explore Business Setup <i className="fa-solid fa-chevron-right"></i>
              </Link>
            </div>
          </div>

          {/* Quick Consultation Link Box */}
          <div
            style={{
              marginTop: '3.5rem',
              textAlign: 'center',
              background: 'var(--bg-card)',
              padding: '2.5rem',
              borderRadius: 'var(--radius-lg)',
              border: '2px solid var(--border-light)',
              boxShadow: 'var(--shadow-md)',
            }}
          >
            <h3 style={{ fontSize: '1.8rem', marginBottom: '0.75rem' }}>
              Need personalized guidance on your taxes or accounting?
            </h3>
            <p style={{ marginBottom: '1.5rem', maxWidth: '680px', marginLeft: 'auto', marginRight: 'auto' }}>
              Schedule a one-on-one virtual consultation directly with Abhishek Patel, CPA. We will review your current
              situation and identify immediate tax-saving opportunities.
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <a
                href="https://calendly.com/apcpaus/free-consultation"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-lg"
              >
                <i className="fa-regular fa-calendar-check"></i> Schedule Free Consultation
              </a>
              <a href="tel:+18609842150" className="btn btn-outline-red btn-lg">
                <i className="fa-solid fa-phone"></i> Call or Text (860) 984-2150
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
           GEOGRAPHIC REACH & CLIENTELE SERVED
           ================================================================= */}
      <section className="section section-dark">
        <div className="container">
          <div className="geographic-box">
            <span
              className="section-eyebrow"
              style={{ background: 'rgba(239, 68, 68, 0.2)', color: '#fca5a5' }}
            >
              <i className="fa-solid fa-globe"></i> Virtual &amp; Local CPA Services
            </span>
            <h2 className="section-title" style={{ color: '#ffffff', marginTop: '0.75rem' }}>
              Serving Clients Remotely All Over The Country From Tomball, TX
            </h2>
            <p style={{ color: '#cbd5e1', fontSize: '1.2rem', maxWidth: '850px', marginTop: '1rem' }}>
              Modern technology allows us to provide seamless, secure, high-touch CPA advisory to individuals and
              businesses wherever you are located. Our clients are currently spread across multiple states, supported by
              secure 256-bit encrypted portals and virtual appointments.
            </p>

            {/* Current Active States */}
            <h4
              style={{
                color: '#ffffff',
                fontSize: '1.15rem',
                marginTop: '2rem',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
              }}
            >
              Active Client Coverage:
            </h4>
            <div className="geo-states-grid">
              <div className="state-badge-card">
                <span className="state-code">TX</span>
                <span className="state-name">Texas (HQ)</span>
              </div>
              <div className="state-badge-card">
                <span className="state-code">CA</span>
                <span className="state-name">California</span>
              </div>
              <div className="state-badge-card">
                <span className="state-code">WA</span>
                <span className="state-name">Washington</span>
              </div>
              <div className="state-badge-card">
                <span className="state-code">OR</span>
                <span className="state-name">Oregon</span>
              </div>
              <div className="state-badge-card">
                <span className="state-code">AZ</span>
                <span className="state-name">Arizona</span>
              </div>
              <div
                className="state-badge-card"
                style={{ borderColor: 'rgba(239, 68, 68, 0.6)', background: 'rgba(185, 28, 28, 0.25)' }}
              >
                <span className="state-code">
                  <i className="fa-solid fa-plus"></i>
                </span>
                <span className="state-name">All 50 US States</span>
              </div>
            </div>

            {/* Greater Houston Local Suburbs */}
            <div style={{ marginTop: '2rem', paddingTop: '2rem', borderTop: '1px solid rgba(255, 255, 255, 0.12)' }}>
              <h4 style={{ color: '#ffffff', fontSize: '1.1rem', marginBottom: '0.75rem' }}>
                <i className="fa-solid fa-map-pin text-red"></i> Greater Houston Communities We Proudly Serve:
              </h4>
              <div className="suburbs-list">
                <span className="suburb-pill">Tomball</span>
                <span className="suburb-pill">The Woodlands</span>
                <span className="suburb-pill">Spring</span>
                <span className="suburb-pill">Cypress</span>
                <span className="suburb-pill">Magnolia</span>
                <span className="suburb-pill">Pinehurst</span>
                <span className="suburb-pill">Katy</span>
                <span className="suburb-pill">Waller</span>
                <span className="suburb-pill">Hockley</span>
                <span className="suburb-pill">Houston Metro</span>
              </div>
            </div>

            {/* Diverse Clientele */}
            <div style={{ marginTop: '2.5rem', paddingTop: '2rem', borderTop: '1px solid rgba(255, 255, 255, 0.12)' }}>
              <h4 style={{ color: '#ffffff', fontSize: '1.1rem', marginBottom: '0.75rem' }}>
                <i className="fa-solid fa-briefcase text-red"></i> Diverse Industries &amp; Professions We Advise:
              </h4>
              <p style={{ color: '#94a3b8', fontSize: '0.98rem', marginBottom: '1rem' }}>
                Whether you are a real estate investor, independent medical practitioner, contractor, or creative
                professional, we understand your industry&apos;s specific tax codes:
              </p>
              <div className="clientele-tags">
                <span className="clientele-tag">Rental Property Landlords</span>
                <span className="clientele-tag">Physicians &amp; Dentists</span>
                <span className="clientele-tag">Architects &amp; Engineers</span>
                <span className="clientele-tag">Attorneys &amp; Legal Offices</span>
                <span className="clientele-tag">General Contractors &amp; Builders</span>
                <span className="clientele-tag">Remodelers &amp; Carpenters</span>
                <span className="clientele-tag">Handymen &amp; Mechanics</span>
                <span className="clientele-tag">Manufacturers &amp; Fabricators</span>
                <span className="clientele-tag">Insurance Agents</span>
                <span className="clientele-tag">Financial Advisors</span>
                <span className="clientele-tag">Hotels &amp; Hospitality</span>
                <span className="clientele-tag">Retailers &amp; E-Commerce</span>
                <span className="clientele-tag">Not-for-Profit Organizations</span>
                <span className="clientele-tag">Consultants &amp; Sales Professionals</span>
                <span className="clientele-tag">Service Members &amp; First Responders</span>
                <span className="clientele-tag">Creative Artists &amp; Retirees</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
           MEET ABHISHEK PATEL, CPA
           ================================================================= */}
      <section className="section" id="about">
        <div className="container">
          <div className="about-preview-grid">
            {/* Photo with warm accent backdrop */}
            <div className="about-image-wrapper">
              <div className="about-image-accent"></div>
              <img src="/assets/images/abhishek-patel.jpg" alt="Abhishek Patel, CPA" className="about-photo" />
            </div>

            {/* Biography & Qualifications */}
            <div className="about-bio-content">
              <span className="section-eyebrow">Personal Attention • CPA Expertise</span>
              <h2 className="section-title">Meet Abhishek Patel, CPA</h2>
              <h3 style={{ fontSize: '1.25rem', color: 'var(--primary)', fontWeight: 700, marginBottom: '1.25rem' }}>
                Founder &amp; Certified Public Accountant
              </h3>

              <p style={{ marginBottom: '1.25rem' }}>
                I am a Certified Public Accountant licensed in the state of Texas with{' '}
                <strong>over 12 years of hands-on experience</strong> in corporate accounting, financial analysis,
                multi-state taxation, and enterprise finance application implementation.
              </p>

              <p style={{ marginBottom: '1.5rem' }}>
                I earned my Bachelor’s in Accounting with a minor in Mathematics from{' '}
                <strong>Eastern Connecticut State University</strong> and my Master’s in Accounting &amp; Taxation
                (MSAT) from the <strong>University of Hartford</strong>. My career has focused on helping business
                owners navigate the complexities of IRS tax laws and build robust, reliable accounting systems that
                foster sustainable growth.
              </p>

              <p style={{ marginBottom: '2rem' }}>
                I currently reside in Tomball (Houston area), Texas with my wonderful wife and two kids. When you work
                with my firm, you deal directly with me—not an inexperienced junior associate. Every tax return,
                financial statement, and general ledger configuration receives my direct, meticulous scrutiny.
              </p>

              <div className="credentials-bar">
                <div className="credential-item">
                  <div className="cred-icon">
                    <i className="fa-solid fa-award"></i>
                  </div>
                  <div className="cred-text">
                    <h4>Licensed Texas CPA</h4>
                    <p>State Board of Public Accountancy</p>
                  </div>
                </div>

                <div className="credential-item">
                  <div className="cred-icon">
                    <i className="fa-solid fa-graduation-cap"></i>
                  </div>
                  <div className="cred-text">
                    <h4>MSAT Degree</h4>
                    <p>University of Hartford</p>
                  </div>
                </div>

                <div className="credential-item">
                  <div className="cred-icon">
                    <i className="fa-solid fa-clock-rotate-left"></i>
                  </div>
                  <div className="cred-text">
                    <h4>12+ Years Experience</h4>
                    <p>Tax, Accounting &amp; Systems</p>
                  </div>
                </div>
              </div>

              <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <Link href="/about" className="btn btn-outline-red">
                  Read Full Biography <i className="fa-solid fa-arrow-right"></i>
                </Link>
                <a
                  href="https://calendly.com/apcpaus/free-consultation"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  <i className="fa-regular fa-calendar-check"></i> Book A Consultation
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
           WHY CHOOSE US & ADVANTAGES
           ================================================================= */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header text-center">
            <span className="section-eyebrow">The CPA Difference</span>
            <h2 className="section-title">Why Work With Abhishek Patel, CPA?</h2>
            <p className="section-subtitle">
              We combine the technical rigor of enterprise-grade accounting with the warmth, agility, and personalized
              care of a dedicated boutique CPA firm.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
            <div
              style={{
                background: 'var(--bg-card)',
                padding: '2rem',
                borderRadius: 'var(--radius-lg)',
                border: '1px solid var(--border-light)',
                boxShadow: 'var(--shadow-sm)',
              }}
            >
              <div style={{ fontSize: '2rem', color: 'var(--primary)', marginBottom: '1rem' }}>
                <i className="fa-solid fa-user-tie"></i>
              </div>
              <h3 style={{ fontSize: '1.3rem', marginBottom: '0.5rem' }}>Direct Access to Your CPA</h3>
              <p style={{ fontSize: '1rem' }}>
                You speak directly with Abhishek Patel. No gatekeepers, no automated call trees, and no handoffs to
                seasonal interns.
              </p>
            </div>

            <div
              style={{
                background: 'var(--bg-card)',
                padding: '2rem',
                borderRadius: 'var(--radius-lg)',
                border: '1px solid var(--border-light)',
                boxShadow: 'var(--shadow-sm)',
              }}
            >
              <div style={{ fontSize: '2rem', color: 'var(--primary)', marginBottom: '1rem' }}>
                <i className="fa-solid fa-chart-pie"></i>
              </div>
              <h3 style={{ fontSize: '1.3rem', marginBottom: '0.5rem' }}>Proactive Tax Planning</h3>
              <p style={{ fontSize: '1rem' }}>
                We do not just look backwards at last year&apos;s receipts. We actively plan throughout the year so you
                keep more of your hard-earned revenue.
              </p>
            </div>

            <div
              style={{
                background: 'var(--bg-card)',
                padding: '2rem',
                borderRadius: 'var(--radius-lg)',
                border: '1px solid var(--border-light)',
                boxShadow: 'var(--shadow-sm)',
              }}
            >
              <div style={{ fontSize: '2rem', color: 'var(--primary)', marginBottom: '1rem' }}>
                <i className="fa-solid fa-shield-virus"></i>
              </div>
              <h3 style={{ fontSize: '1.3rem', marginBottom: '0.5rem' }}>IRS Representation Rights</h3>
              <p style={{ fontSize: '1rem' }}>
                As a licensed CPA, Abhishek Patel holds unrestricted rights to represent you directly before the IRS in
                case of audits or letters.
              </p>
            </div>

            <div
              style={{
                background: 'var(--bg-card)',
                padding: '2rem',
                borderRadius: 'var(--radius-lg)',
                border: '1px solid var(--border-light)',
                boxShadow: 'var(--shadow-sm)',
              }}
            >
              <div style={{ fontSize: '2rem', color: 'var(--primary)', marginBottom: '1rem' }}>
                <i className="fa-solid fa-mobile-screen-button"></i>
              </div>
              <h3 style={{ fontSize: '1.3rem', marginBottom: '0.5rem' }}>Call or Text Accessibility</h3>
              <p style={{ fontSize: '1rem' }}>
                We know you are busy running your business. Reach out via call, text, email, or schedule a Zoom meet
                with total ease.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
           CONTACT & INQUIRY FORM SECTION
           ================================================================= */}
      <section className="section" id="contact">
        <div className="container">
          <div className="section-header text-center">
            <span className="section-eyebrow">Get In Touch</span>
            <h2 className="section-title">Let&apos;s Discuss Your Tax &amp; Business Needs</h2>
            <p className="section-subtitle">
              Reach out today to ask a question, request a free consultation, or schedule a one-on-one review.
            </p>
          </div>

          <div className="contact-grid">
            {/* Contact Details Card */}
            <div className="contact-info-card">
              <h3 style={{ fontSize: '1.6rem', marginBottom: '1.75rem', color: 'var(--secondary)' }}>
                Contact Information
              </h3>

              <div className="contact-detail-row">
                <div className="contact-detail-icon">
                  <i className="fa-solid fa-phone"></i>
                </div>
                <div className="contact-detail-body">
                  <h4>Phone (Call or Text)</h4>
                  <p>
                    <a href="tel:+18609842150">(860) 984-2150</a>
                  </p>
                  <small style={{ color: '#64748b' }}>Fast response via phone call or SMS text</small>
                </div>
              </div>

              <div className="contact-detail-row">
                <div className="contact-detail-icon">
                  <i className="fa-solid fa-envelope"></i>
                </div>
                <div className="contact-detail-body">
                  <h4>Email</h4>
                  <p>
                    <a href="mailto:apatel@apcpa.us">apatel@apcpa.us</a>
                  </p>
                  <small style={{ color: '#64748b' }}>Send inquiries, questions or requests</small>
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
                  <small style={{ color: '#b91c1c', fontWeight: 600 }}>* In-person meetings by appointment only</small>
                </div>
              </div>

              <div className="contact-detail-row">
                <div className="contact-detail-icon">
                  <i className="fa-solid fa-business-time"></i>
                </div>
                <div className="contact-detail-body">
                  <h4>Business Hours</h4>
                  <p style={{ fontSize: '1rem', fontWeight: 500 }}>
                    <strong>Mon – Fri:</strong> 9:00 AM – 5:00 PM
                    <br />
                    <strong>Sat – Sun:</strong> 10:00 AM – 6:00 PM
                  </p>
                </div>
              </div>

              <div
                style={{
                  marginTop: '2rem',
                  paddingTop: '1.5rem',
                  borderTop: '1px solid var(--border-light)',
                  display: 'flex',
                  gap: '1rem',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                }}
              >
                <a
                  href="https://poplme.co/hash/xGXzN12v/1/s"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline-red"
                  style={{ fontSize: '0.95rem' }}
                >
                  <i className="fa-solid fa-id-card"></i> Digital Business Card
                </a>
                <a
                  href="https://www.linkedin.com/in/abhishek-patel-cpa-msat-81194823"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline-red"
                  style={{ fontSize: '0.95rem' }}
                >
                  <i className="fa-brands fa-linkedin"></i> LinkedIn Profile
                </a>
              </div>
            </div>

            {/* Form Card */}
            <ContactForm variant="home" />
          </div>
        </div>
      </section>
    </>
  );
}
