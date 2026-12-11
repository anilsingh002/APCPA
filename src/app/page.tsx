import Link from 'next/link';
import TypingText from '@/components/TypingText';
import TaxCountdown from '@/components/TaxCountdown';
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
  title: 'Abhishek Patel, CPA, PLLC | CPA, Tax & QuickBooks | Tomball, TX',
  description:
    'Licensed Texas CPA in Tomball, TX providing individual & business tax preparation, QuickBooks setup, bookkeeping, payroll, and IRS representation nationwide.',
  path: '/',
  keywords: [
    'CPA Tomball TX',
    'Abhishek Patel CPA',
    'Tax Preparation Tomball TX',
    'QuickBooks Setup',
    'Accounting Applications Implementation',
    'Payroll Processing CPA',
    'Account Reconciliations',
    'Small Business CPA Houston',
    'IRS Representation CPA',
  ],
});

const homeJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${SITE_URL}/#webpage`,
      url: SITE_URL,
      name: 'Abhishek Patel, CPA, PLLC | Tax Preparation, Accounting & QuickBooks Services | Tomball, TX',
      description:
        'Licensed CPA in Tomball, TX serving clients nationwide with proactive tax planning, business and individual returns, QuickBooks setup, accounting support, payroll processing, account reconciliations, and IRS representation.',
      isPartOf: { '@id': WEBSITE_ID },
      about: { '@id': ORGANIZATION_ID },
      inLanguage: 'en-US',
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['.hero-title', '.hero-subtitle', '.geographic-box .section-title'],
      },
    },
    buildBreadcrumbJsonLd([{ name: 'Home', path: '/' }]),
    buildFaqJsonLd('/', [
      {
        question: 'What tax and accounting services does Abhishek Patel, CPA, PLLC provide?',
        answer:
          'Abhishek Patel, CPA, PLLC provides federal and multi-state tax preparation and proactive planning (Forms 1040, Schedule C, 1065, 1120-S, 1120, 1041, 706, 990, and 709), accounting applications implementation and QuickBooks setup, ongoing accounting support, payroll processing (Forms 941, 940, W-2, and 1099), bank and credit card account reconciliations, IRS audit representation, and LLC/S-Corp/C-Corp business formation.',
      },
      {
        question: 'Where is Abhishek Patel, CPA, PLLC located and which areas do you serve?',
        answer:
          'The firm is located at 13314 Columbia Key Dr, Tomball, TX 77377 (in-person meetings by appointment) and serves Greater Houston communities including Tomball, The Woodlands, Spring, Cypress, Magnolia, Pinehurst, Katy, Waller, and Hockley, as well as active clients across Texas, California, Washington, Oregon, Arizona, Louisiana, Virginia, New York, Kansas, and all 50 US states virtually.',
      },
      {
        question: 'Can Abhishek Patel, CPA represent clients before the IRS?',
        answer:
          'Yes. As a licensed Texas Certified Public Accountant (CPA), Abhishek Patel holds unrestricted representation rights before the IRS for audit defense, IRS notice and letter resolution, penalty abatement requests, back tax filings, and installment agreements.',
      },
      {
        question: 'What are Abhishek Patel’s CPA credentials and experience?',
        answer:
          'Abhishek Patel is a licensed Texas CPA with over 12 years of extensive experience in accounting, financial statement analysis, multi-state tax planning, and enterprise finance application implementation. He holds a Master’s in Accounting & Taxation (MSAT) from the University of Hartford and a Bachelor’s in Accounting (minor in Mathematics) from Eastern Connecticut State University.',
      },
      {
        question: 'How do I contact or schedule a consultation with Abhishek Patel, CPA?',
        answer:
          'You can call or text (860) 984-2150, email apatel@apcpa.us, or schedule a free consultation online via Calendly. Business hours (CST) are Monday through Friday 9:00 AM–5:00 PM and Saturday through Sunday 10:00 AM–6:00 PM.',
      },
    ]),
  ],
};

export default function HomePage() {
  return (
    <>
      <link
        rel="preload"
        as="image"
        href="/assets/images/hero-nature.webp"
        type="image/webp"
        media="(min-width: 769px)"
        fetchPriority="high"
      />
      <link
        rel="preload"
        as="image"
        href="/assets/images/hero-nature-mobile.webp"
        type="image/webp"
        media="(max-width: 768px)"
        fetchPriority="high"
      />
      <JsonLd data={homeJsonLd} />
      {/* =================================================================
           HERO BANNER - THE BIG PICTURE
           ================================================================= */}
      <section className="hero-banner">
        <div className="container">
          <div className="hero-content">
            <div className="hero-tagline-badge">
              <i className="fa-solid fa-certificate text-red" aria-hidden="true"></i> Licensed CPA • Serving Client Nationwide from Tomball, TX
            </div>

            <h1 className="hero-title">
              Expert Tax &amp; Accounting for <span className="highlight-red">Your Peace of Mind</span>
            </h1>

            <TypingText />

            <p className="hero-subtitle">
              From complex business returns and year-round tax planning to payroll processing and QuickBooks
              implementation, we deliver personalized financial guidance that saves you money, keeps you compliant, and
              eliminates tax stress.
            </p>

            <div className="hero-trust-chips">
              <span className="trust-chip">
                <i className="fa-solid fa-shield-halved" aria-hidden="true"></i> 12+ Years Accounting Experience
              </span>
              <span className="trust-chip">
                <i className="fa-solid fa-graduation-cap" aria-hidden="true"></i> MS in Accounting &amp; Taxation
              </span>
              <span className="trust-chip">
                <i className="fa-solid fa-laptop-code" aria-hidden="true"></i> QuickBooks Setup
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
           GEOGRAPHIC REACH & CLIENTELE SERVED
           ================================================================= */}
      <section className="section section-dark">
        <div className="container">
          <div className="geographic-box">
            <div className="geo-header">
              <span
                className="section-eyebrow"
                style={{ background: 'rgba(239, 68, 68, 0.2)', color: '#fca5a5' }}
              >
                <i className="fa-solid fa-globe" aria-hidden="true"></i> Virtual &amp; Local CPA Services
              </span>
              <h2 className="section-title" style={{ color: '#ffffff', marginTop: '0.5rem' }}>
                Serving Clients All Over The Country From Tomball, TX
              </h2>
              <p style={{ color: '#cbd5e1', fontSize: '1.15rem', maxWidth: '820px', margin: '0.75rem auto 0' }}>
                Modern technology allows us to provide seamless, secure, high-touch CPA advisory to individuals and
                businesses wherever you are located. Our clients are currently spread across multiple states, supported
                by secure portal and virtual appointment.
              </p>
            </div>

            {/* Current Active States */}
            <div className="geo-coverage-block">
              <h4 className="geo-subheading">
                <i className="fa-solid fa-location-crosshairs text-red" aria-hidden="true"></i> Active Client Coverage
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
                <div className="state-badge-card">
                  <span className="state-code">LA</span>
                  <span className="state-name">Louisiana</span>
                </div>
                <div className="state-badge-card">
                  <span className="state-code">VA</span>
                  <span className="state-name">Virginia</span>
                </div>
                <div className="state-badge-card">
                  <span className="state-code">NY</span>
                  <span className="state-name">New York</span>
                </div>
                <div className="state-badge-card">
                  <span className="state-code">KS</span>
                  <span className="state-name">Kansas</span>
                </div>
                <div
                  className="state-badge-card"
                  style={{ borderColor: 'rgba(239, 68, 68, 0.6)', background: 'rgba(185, 28, 28, 0.25)' }}
                >
                  <span className="state-code">
                    <i className="fa-solid fa-plus" aria-hidden="true"></i>
                  </span>
                  <span className="state-name">All 50 US States</span>
                </div>
              </div>
            </div>

            {/* Bottom Two-Column Grid: Local Suburbs + Industries */}
            <div className="geo-columns-grid">
              {/* Greater Houston Local Suburbs */}
              <div className="geo-subpanel">
                <h4 className="geo-panel-title">
                  <i className="fa-solid fa-map-pin text-red" aria-hidden="true"></i> Greater Houston Communities We Serve
                </h4>
                <p style={{ color: '#94a3b8', fontSize: '0.95rem', marginBottom: '1.15rem' }}>
                  Serving local clients from our Tomball office (in-person meetings by appointment):
                </p>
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
              <div className="geo-subpanel">
                <h4 className="geo-panel-title">
                  <i className="fa-solid fa-briefcase text-red" aria-hidden="true"></i> Diverse Industries &amp; Professions We Advise
                </h4>
                <p style={{ color: '#94a3b8', fontSize: '0.95rem', marginBottom: '1.15rem' }}>
                  Whether you are a real estate investor, independent medical practitioner, contractor, or creative
                  professional, we understand your industry&apos;s specific tax codes:
                </p>
                <div className="clientele-tags">
                  <span className="clientele-tag">
                    <i className="fa-solid fa-check text-red" aria-hidden="true"></i> Rental Property Landlords
                  </span>
                  <span className="clientele-tag">
                    <i className="fa-solid fa-check text-red" aria-hidden="true"></i> Physicians &amp; Dentists
                  </span>
                  <span className="clientele-tag">
                    <i className="fa-solid fa-check text-red" aria-hidden="true"></i> Architects &amp; Engineers
                  </span>
                  <span className="clientele-tag">
                    <i className="fa-solid fa-check text-red" aria-hidden="true"></i> Attorneys &amp; Legal Offices
                  </span>
                  <span className="clientele-tag">
                    <i className="fa-solid fa-check text-red" aria-hidden="true"></i> General Contractors &amp; Builders
                  </span>
                  <span className="clientele-tag">
                    <i className="fa-solid fa-check text-red" aria-hidden="true"></i> Remodelers &amp; Carpenters
                  </span>
                  <span className="clientele-tag">
                    <i className="fa-solid fa-check text-red" aria-hidden="true"></i> Handymen &amp; Mechanics
                  </span>
                  <span className="clientele-tag">
                    <i className="fa-solid fa-check text-red" aria-hidden="true"></i> Manufacturers &amp; Fabricators
                  </span>
                  <span className="clientele-tag">
                    <i className="fa-solid fa-check text-red" aria-hidden="true"></i> Insurance Agents
                  </span>
                  <span className="clientele-tag">
                    <i className="fa-solid fa-check text-red" aria-hidden="true"></i> Financial Advisors
                  </span>
                  <span className="clientele-tag">
                    <i className="fa-solid fa-check text-red" aria-hidden="true"></i> Hotels &amp; Hospitality
                  </span>
                  <span className="clientele-tag">
                    <i className="fa-solid fa-check text-red" aria-hidden="true"></i> Retailers &amp; E-Commerce
                  </span>
                  <span className="clientele-tag">
                    <i className="fa-solid fa-check text-red" aria-hidden="true"></i> Not-for-Profit Organizations
                  </span>
                  <span className="clientele-tag">
                    <i className="fa-solid fa-check text-red" aria-hidden="true"></i> Consultants &amp; Sales Professionals
                  </span>
                  <span className="clientele-tag">
                    <i className="fa-solid fa-check text-red" aria-hidden="true"></i> Service Members &amp; First Responders
                  </span>
                  <span className="clientele-tag">
                    <i className="fa-solid fa-check text-red" aria-hidden="true"></i> Creative Artists &amp; Retirees
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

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
                <i className="fa-solid fa-file-invoice-dollar" aria-hidden="true"></i>
              </div>
              <h3 className="service-title">Tax Preparation &amp; Planning</h3>
              <p className="service-desc">
                Complete federal and multi-state tax return preparation and proactive strategy to minimize your tax
                liability before deadlines arrive.
              </p>
              <ul className="service-features-list">
                <li>
                  <i className="fa-solid fa-check-circle" aria-hidden="true"></i> Individual Returns (IRS Form 1040)
                </li>
                <li>
                  <i className="fa-solid fa-check-circle" aria-hidden="true"></i> Partnerships &amp; LLCs (IRS Form 1065)
                </li>
                <li>
                  <i className="fa-solid fa-check-circle" aria-hidden="true"></i> S-Corporations (IRS Form 1120-S)
                </li>
                <li>
                  <i className="fa-solid fa-check-circle" aria-hidden="true"></i> C-Corporations (IRS Form 1120)
                </li>
                <li>
                  <i className="fa-solid fa-check-circle" aria-hidden="true"></i> Trusts (1041), Estates (706) &amp; Gifts (709)
                </li>
              </ul>
              <Link href="/services#tax-preparation" className="service-link">
                Explore Tax Services <i className="fa-solid fa-chevron-right" aria-hidden="true"></i>
              </Link>
            </div>

            {/* Service 2: QuickBooks & Other Accounting Systems Implementation */}
            <div className="service-card">
              <div className="service-icon-box">
                <i className="fa-solid fa-laptop-code" aria-hidden="true"></i>
              </div>
              <h3 className="service-title">QuickBooks &amp; Other Accounting Systems Implementation</h3>
              <p className="service-desc">
                Full-cycle configuration of Intuit QuickBooks. We set up your business general ledger, customize chart
                of accounts, and build streamlined workflows.
              </p>
              <ul className="service-features-list">
                <li>
                  <i className="fa-solid fa-check-circle" aria-hidden="true"></i> QuickBooks Online &amp; Desktop Setup
                </li>
                <li>
                  <i className="fa-solid fa-check-circle" aria-hidden="true"></i> General Ledger &amp; Chart of Accounts
                </li>
                <li>
                  <i className="fa-solid fa-check-circle" aria-hidden="true"></i> Workflow Automation &amp; Invoicing
                </li>
                <li>
                  <i className="fa-solid fa-check-circle" aria-hidden="true"></i> Financial App &amp; Bank Integrations
                </li>
                <li>
                  <i className="fa-solid fa-check-circle" aria-hidden="true"></i> 1-on-1 Client Training &amp; Ongoing Help
                </li>
              </ul>
              <Link href="/services#quickbooks" className="service-link">
                Learn About QuickBooks <i className="fa-solid fa-chevron-right" aria-hidden="true"></i>
              </Link>
            </div>

            {/* Service 3: Accounting Support */}
            <div className="service-card">
              <div className="service-icon-box">
                <i className="fa-solid fa-calculator" aria-hidden="true"></i>
              </div>
              <h3 className="service-title">Accounting Support</h3>
              <p className="service-desc">
                Accurate, reliable bookkeeping and financial write-up so you always know where your business stands
                without spending hours on paperwork.
              </p>
              <ul className="service-features-list">
                <li>
                  <i className="fa-solid fa-check-circle" aria-hidden="true"></i> Monthly &amp; Quarterly Bookkeeping
                </li>
                <li>
                  <i className="fa-solid fa-check-circle" aria-hidden="true"></i> Financial Statements (P&amp;L, Balance Sheet)
                </li>
                <li>
                  <i className="fa-solid fa-check-circle" aria-hidden="true"></i> Cash Flow Analysis &amp; Budgeting
                </li>
                <li>
                  <i className="fa-solid fa-check-circle" aria-hidden="true"></i> General Ledger Maintenance
                </li>
                <li>
                  <i className="fa-solid fa-check-circle" aria-hidden="true"></i> Year-End Tax-Ready Books
                </li>
              </ul>
              <Link href="/services#bookkeeping" className="service-link">
                Explore Bookkeeping <i className="fa-solid fa-chevron-right" aria-hidden="true"></i>
              </Link>
            </div>

            {/* Service 4: Payroll Processing */}
            <div className="service-card">
              <div className="service-icon-box">
                <i className="fa-solid fa-money-check-dollar" aria-hidden="true"></i>
              </div>
              <h3 className="service-title">Payroll Processing</h3>
              <p className="service-desc">
                Independent, dedicated payroll processing and payroll tax compliance so your team is paid accurately
                and on time without administrative stress.
              </p>
              <ul className="service-features-list">
                <li>
                  <i className="fa-solid fa-check-circle" aria-hidden="true"></i> On-Time Payroll Processing &amp; Direct Deposit
                </li>
                <li>
                  <i className="fa-solid fa-check-circle" aria-hidden="true"></i> Pay Stubs &amp; Payroll Deductions Management
                </li>
                <li>
                  <i className="fa-solid fa-check-circle" aria-hidden="true"></i> Payroll Tax Filings (941, 940, State)
                </li>
                <li>
                  <i className="fa-solid fa-check-circle" aria-hidden="true"></i> Federal &amp; State Unemployment Compliance
                </li>
                <li>
                  <i className="fa-solid fa-check-circle" aria-hidden="true"></i> 1099 &amp; W-2 Year-End Filings
                </li>
              </ul>
              <Link href="/services#payroll" className="service-link">
                Explore Payroll Support <i className="fa-solid fa-chevron-right" aria-hidden="true"></i>
              </Link>
            </div>

            {/* Service 5: Account Reconciliations */}
            <div className="service-card">
              <div className="service-icon-box">
                <i className="fa-solid fa-scale-balanced" aria-hidden="true"></i>
              </div>
              <h3 className="service-title">Account Reconciliations</h3>
              <p className="service-desc">
                Meticulous monthly reconciliations of bank, credit card, and balance sheet accounts to keep your books
                accurate and prevent discrepancies or fraud.
              </p>
              <ul className="service-features-list">
                <li>
                  <i className="fa-solid fa-check-circle" aria-hidden="true"></i> Bank &amp; Credit Card Reconciliations
                </li>
                <li>
                  <i className="fa-solid fa-check-circle" aria-hidden="true"></i> General Ledger Transaction Matching
                </li>
                <li>
                  <i className="fa-solid fa-check-circle" aria-hidden="true"></i> Duplicate Charge &amp; Discrepancy Detection
                </li>
                <li>
                  <i className="fa-solid fa-check-circle" aria-hidden="true"></i> Accounts Payable &amp; Vendor Management
                </li>
                <li>
                  <i className="fa-solid fa-check-circle" aria-hidden="true"></i> Audit-Ready Monthly Reconciliation Reports
                </li>
              </ul>
              <Link href="/services#reconciliations" className="service-link">
                Explore Reconciliations <i className="fa-solid fa-chevron-right" aria-hidden="true"></i>
              </Link>
            </div>

            {/* Service 5: IRS Representation & Problem Resolution */}
            <div className="service-card">
              <div className="service-icon-box">
                <i className="fa-solid fa-shield-halved" aria-hidden="true"></i>
              </div>
              <h3 className="service-title">IRS Representation &amp; Tax Relief</h3>
              <p className="service-desc">
                Received an IRS notice or audit inquiry? As a licensed CPA, Abhishek Patel provides authoritative
                defense and representation before the IRS.
              </p>
              <ul className="service-features-list">
                <li>
                  <i className="fa-solid fa-check-circle" aria-hidden="true"></i> IRS Audit Representation &amp; Defense
                </li>
                <li>
                  <i className="fa-solid fa-check-circle" aria-hidden="true"></i> Penalty Abatement Requests
                </li>
                <li>
                  <i className="fa-solid fa-check-circle" aria-hidden="true"></i> Unfiled Prior Year Returns
                </li>
                <li>
                  <i className="fa-solid fa-check-circle" aria-hidden="true"></i> IRS Notice &amp; Letter Resolution
                </li>
                <li>
                  <i className="fa-solid fa-check-circle" aria-hidden="true"></i> Installment Agreements &amp; Settlements
                </li>
              </ul>
              <Link href="/services#irs-representation" className="service-link">
                Explore IRS Relief <i className="fa-solid fa-chevron-right" aria-hidden="true"></i>
              </Link>
            </div>

            {/* Service 6: Business Formations & Strategic Advisory */}
            <div className="service-card">
              <div className="service-icon-box">
                <i className="fa-solid fa-chart-line" aria-hidden="true"></i>
              </div>
              <h3 className="service-title">Business Formations &amp; Advisory</h3>
              <p className="service-desc">
                Starting a business? Choosing between Sole Proprietorship, LLC, S-Corp, or C-Corp significantly
                impacts your tax bill. We guide you every step.
              </p>
              <ul className="service-features-list">
                <li>
                  <i className="fa-solid fa-check-circle" aria-hidden="true"></i> LLC, S-Corp &amp; C-Corp Formation
                </li>
                <li>
                  <i className="fa-solid fa-check-circle" aria-hidden="true"></i> Federal EIN &amp; State Tax ID Registration
                </li>
                <li>
                  <i className="fa-solid fa-check-circle" aria-hidden="true"></i> Entity Classification Election (Form 2553)
                </li>
                <li>
                  <i className="fa-solid fa-check-circle" aria-hidden="true"></i> Financial Systems Architecture
                </li>
                <li>
                  <i className="fa-solid fa-check-circle" aria-hidden="true"></i> Strategic Growth Advisory
                </li>
              </ul>
              <Link href="/services#business-formations" className="service-link">
                Explore Business Setup <i className="fa-solid fa-chevron-right" aria-hidden="true"></i>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
           WHY CHOOSE US & ADVANTAGES
           ================================================================= */}
      <section className="section">
        <div className="container">
          <div className="section-header text-center">
            <span className="section-eyebrow">The CPA Difference</span>
            <h2 className="section-title">Why Work With Abhishek Patel, CPA?</h2>
            <p className="section-subtitle">
              We combine the technical rigor of enterprise-grade accounting with the warmth, agility, and personalized
              care of a dedicated boutique CPA firm.
            </p>
          </div>

          <div className="why-choose-grid">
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
                <i className="fa-solid fa-user-tie" aria-hidden="true"></i>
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
                <i className="fa-solid fa-chart-pie" aria-hidden="true"></i>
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
                <i className="fa-solid fa-shield-virus" aria-hidden="true"></i>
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
                <i className="fa-solid fa-mobile-screen-button" aria-hidden="true"></i>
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
    </>
  );
}
