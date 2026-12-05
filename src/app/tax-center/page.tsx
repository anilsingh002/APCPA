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
  title: 'Tax Center & Deadlines | Abhishek Patel, CPA, PLLC',
  description:
    'Important IRS tax filing deadlines, tax calendar, IRS forms guide (Forms 1040, 1065, 1120, 1120-S, 1041), and taxpayer resources from Abhishek Patel, CPA.',
  path: '/tax-center',
  keywords: [
    'IRS Tax Deadlines',
    'March 15 S-Corp Deadline',
    'April 15 Form 1040 Deadline',
    'Tax Extension Dates September 15 October 15',
    'IRS Forms Guide',
    'Texas Comptroller Portal',
    'IRS Direct Pay',
  ],
  ogTitle: 'Tax Center & IRS Deadlines | Abhishek Patel, CPA, PLLC',
  ogDescription:
    'Critical IRS filing and extension dates, tax forms guide, and official IRS & Texas Comptroller links.',
});

const taxCenterJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${SITE_URL}/tax-center/#webpage`,
      url: `${SITE_URL}/tax-center`,
      name: 'Tax Deadlines & Client Resources | Abhishek Patel, CPA, PLLC',
      isPartOf: { '@id': WEBSITE_ID },
      about: { '@id': ORGANIZATION_ID },
      inLanguage: 'en-US',
    },
    buildBreadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: 'Tax Center', path: '/tax-center' },
    ]),
    buildFaqJsonLd('/tax-center', [
      {
        question: 'When are Partnerships (Form 1065) and S-Corporations (Form 1120-S) due?',
        answer:
          'Calendar-year Partnerships (IRS Form 1065) and S-Corporations (IRS Form 1120-S) are due March 15, with an extended filing deadline of September 15.',
      },
      {
        question: 'When are Individual (Form 1040), Schedule C, Trust (Form 1041), and C-Corporation (Form 1120) tax returns due?',
        answer:
          'Individual tax returns (Form 1040), Schedule C sole proprietorships, Estates and Trusts (Form 1041), C-Corporations (Form 1120), and Gift Tax returns (Form 709) are due April 15. With a timely extension, Forms 1040, Schedule C, 1120, and 709 are due October 15, and Form 1041 is due September 30.',
      },
      {
        question: 'When are IRS Form 706 (Estate Tax) and Form 990 (Non-Profit) due?',
        answer:
          'IRS Form 706 (Estate Tax) is due 9 months after the date of death with a 6-month extension available. IRS Form 990 (Non-Profit) is due on the 15th day of the 5th month after the organization’s tax year-end with a 6-month extension available.',
      },
      {
        question: 'Where can I check my IRS tax refund status or pay federal taxes online?',
        answer:
          'You can check your federal refund status via the official IRS Where’s My Refund tracker at irs.gov/refunds, make federal payments through IRS Direct Pay at irs.gov/payments, and manage Texas franchise and sales taxes at comptroller.texas.gov.',
      },
    ]),
  ],
};

export default function TaxCenterPage() {
  return (
    <>
      <JsonLd data={taxCenterJsonLd} />
      {/* Banner */}
      <div className="page-banner page-banner--mountains-deep">
        <div className="container text-center">
          <span
            className="section-eyebrow"
            style={{ background: 'rgba(220, 38, 38, 0.25)', color: '#fca5a5' }}
          >
            Tax Season Central
          </span>
          <h1 className="page-banner-title">
            Tax Deadlines &amp; Client Resources
          </h1>
          <p style={{ color: '#cbd5e1', maxWidth: '750px', margin: '0 auto', fontSize: '1.2rem' }}>
            Stay ahead of critical IRS filing dates, understand key tax return forms, and access essential tools to
            track your refund or organize your documents.
          </p>
        </div>
      </div>

      {/* Tax Season Deadlines Section */}
      <section className="section" id="deadlines">
        <div className="container">
          <div className="section-header text-center">
            <span className="section-eyebrow">Key IRS Deadlines</span>
            <h2 className="section-title">Critical Tax Filing &amp; Extension Dates</h2>
            <p className="section-subtitle">
              Missing IRS deadlines triggers costly failure-to-file and failure-to-pay penalties. Plan ahead with your
              CPA to file accurately or timely request an extension.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
              gap: '1.5rem',
              marginBottom: '3.5rem',
            }}
          >
            {/* March 15 */}
            <div
              style={{
                background: 'var(--bg-card)',
                borderRadius: 'var(--radius-lg)',
                border: '1px solid var(--border-light)',
                padding: '2rem',
                boxShadow: 'var(--shadow-md)',
                borderTop: '5px solid var(--primary)',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <span style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--primary)' }}>March 15</span>
                <span
                  style={{
                    background: 'var(--primary-light)',
                    color: 'var(--primary)',
                    padding: '0.25rem 0.65rem',
                    borderRadius: 'var(--radius-full)',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                  }}
                >
                  Business Deadline
                </span>
              </div>
              <h3 style={{ fontSize: '1.25rem', color: 'var(--secondary)', marginBottom: '0.75rem' }}>
                Partnerships &amp; S-Corporations
              </h3>
              <p style={{ fontSize: '0.95rem', marginBottom: '1rem' }}>
                Filing deadline for calendar-year Partnerships (<strong>Form 1065</strong>) and S-Corporations (
                <strong>Form 1120-S</strong>). Schedule K-1s must be distributed to owners.
              </p>
              <small style={{ color: 'var(--text-muted)', fontWeight: 600, marginTop: 'auto' }}>
                <i className="fa-regular fa-calendar-check text-red"></i> Extension Date: September 15
              </small>
            </div>

            {/* April 15 */}
            <div
              style={{
                background: 'var(--bg-card)',
                borderRadius: 'var(--radius-lg)',
                border: '1px solid var(--border-light)',
                padding: '2rem',
                boxShadow: 'var(--shadow-md)',
                borderTop: '5px solid var(--primary)',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <span style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--primary)' }}>April 15</span>
                <span
                  style={{
                    background: 'var(--primary-light)',
                    color: 'var(--primary)',
                    padding: '0.25rem 0.65rem',
                    borderRadius: 'var(--radius-full)',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                  }}
                >
                  Individual &amp; Corporate
                </span>
              </div>
              <h3 style={{ fontSize: '1.25rem', color: 'var(--secondary)', marginBottom: '0.75rem' }}>
                Individuals, Sole Props &amp; C-Corps
              </h3>
              <p style={{ fontSize: '0.95rem', marginBottom: '1rem' }}>
                Filing deadline for Individual Tax Returns (<strong>Form 1040</strong>), Schedule C, Estates/Trusts (
                <strong>Form 1041</strong>), and C-Corps (<strong>Form 1120</strong>). Q1 estimated taxes due.
              </p>
              <small style={{ color: 'var(--text-muted)', fontWeight: 600, marginTop: 'auto' }}>
                <i className="fa-regular fa-calendar-check text-red"></i> Extension Date: October 15
              </small>
            </div>

            {/* September 15 */}
            <div
              style={{
                background: 'var(--bg-card)',
                borderRadius: 'var(--radius-lg)',
                border: '1px solid var(--border-light)',
                padding: '2rem',
                boxShadow: 'var(--shadow-md)',
                borderTop: '5px solid var(--secondary)',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <span style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--secondary)' }}>September 15</span>
                <span
                  style={{
                    background: 'var(--bg-alt)',
                    color: 'var(--secondary)',
                    padding: '0.25rem 0.65rem',
                    borderRadius: 'var(--radius-full)',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                  }}
                >
                  Extended Business
                </span>
              </div>
              <h3 style={{ fontSize: '1.25rem', color: 'var(--secondary)', marginBottom: '0.75rem' }}>
                Extended Partnerships &amp; S-Corps
              </h3>
              <p style={{ fontSize: '0.95rem', marginBottom: '1rem' }}>
                Final extended deadline to file Form 1065 and Form 1120-S with the IRS. Also due: Q3 estimated tax
                payment for individuals and businesses.
              </p>
              <small style={{ color: 'var(--text-muted)', fontWeight: 600, marginTop: 'auto' }}>
                <i className="fa-solid fa-flag-checkered text-red"></i> Final Extended Date
              </small>
            </div>

            {/* October 15 */}
            <div
              style={{
                background: 'var(--bg-card)',
                borderRadius: 'var(--radius-lg)',
                border: '1px solid var(--border-light)',
                padding: '2rem',
                boxShadow: 'var(--shadow-md)',
                borderTop: '5px solid var(--secondary)',
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <span style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--secondary)' }}>October 15</span>
                <span
                  style={{
                    background: 'var(--bg-alt)',
                    color: 'var(--secondary)',
                    padding: '0.25rem 0.65rem',
                    borderRadius: 'var(--radius-full)',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                  }}
                >
                  Extended Individual
                </span>
              </div>
              <h3 style={{ fontSize: '1.25rem', color: 'var(--secondary)', marginBottom: '0.75rem' }}>
                Extended Individual Returns
              </h3>
              <p style={{ fontSize: '0.95rem', marginBottom: '1rem' }}>
                Final deadline to file extended individual income tax returns (<strong>Form 1040</strong>) and
                C-Corporation returns (<strong>Form 1120</strong>).
              </p>
              <small style={{ color: 'var(--text-muted)', fontWeight: 600, marginTop: 'auto' }}>
                <i className="fa-solid fa-flag-checkered text-red"></i> Final Extended Date
              </small>
            </div>
          </div>

          {/* IRS Form Reference Directory */}
          <div className="tax-directory-box">
            <h3 style={{ fontSize: '1.8rem', marginBottom: '1.5rem', color: 'var(--secondary)' }}>
              <i className="fa-solid fa-book-bookmark text-red"></i> Guide to IRS Tax Forms &amp; Returns We Prepare
            </h3>

            <div style={{ overflowX: 'auto' }}>
              <table
                aria-label="IRS Tax Forms, Standard Filing Due Dates, and Extended Dates"
                style={{
                  width: '100%',
                  borderCollapse: 'collapse',
                  textAlign: 'left',
                  background: 'var(--bg-card)',
                  borderRadius: 'var(--radius-md)',
                  overflow: 'hidden',
                  boxShadow: 'var(--shadow-sm)',
                }}
              >
                <thead>
                  <tr style={{ background: 'var(--secondary)', color: '#ffffff' }}>
                    <th scope="col" style={{ padding: '1rem 1.25rem' }}>IRS Form</th>
                    <th scope="col" style={{ padding: '1rem 1.25rem' }}>Entity / Purpose</th>
                    <th scope="col" style={{ padding: '1rem 1.25rem' }}>Standard Due Date</th>
                    <th scope="col" style={{ padding: '1rem 1.25rem' }}>Extended Date</th>
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ borderBottom: '1px solid var(--border-light)' }}>
                    <td style={{ padding: '1rem 1.25rem', fontWeight: 700, color: 'var(--primary)' }}>Form 1040</td>
                    <td style={{ padding: '1rem 1.25rem' }}>U.S. Individual Income Tax Return</td>
                    <td style={{ padding: '1rem 1.25rem' }}>April 15</td>
                    <td style={{ padding: '1rem 1.25rem' }}>October 15</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid var(--border-light)', background: 'var(--bg-main)' }}>
                    <td style={{ padding: '1rem 1.25rem', fontWeight: 700, color: 'var(--primary)' }}>
                      Schedule C (1040)
                    </td>
                    <td style={{ padding: '1rem 1.25rem' }}>Sole Proprietorship Profit or Loss from Business</td>
                    <td style={{ padding: '1rem 1.25rem' }}>April 15</td>
                    <td style={{ padding: '1rem 1.25rem' }}>October 15</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid var(--border-light)' }}>
                    <td style={{ padding: '1rem 1.25rem', fontWeight: 700, color: 'var(--primary)' }}>Form 1065</td>
                    <td style={{ padding: '1rem 1.25rem' }}>U.S. Return of Partnership Income (LLCs / Partnerships)</td>
                    <td style={{ padding: '1rem 1.25rem' }}>March 15</td>
                    <td style={{ padding: '1rem 1.25rem' }}>September 15</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid var(--border-light)', background: 'var(--bg-main)' }}>
                    <td style={{ padding: '1rem 1.25rem', fontWeight: 700, color: 'var(--primary)' }}>Form 1120-S</td>
                    <td style={{ padding: '1rem 1.25rem' }}>U.S. Income Tax Return for an S-Corporation</td>
                    <td style={{ padding: '1rem 1.25rem' }}>March 15</td>
                    <td style={{ padding: '1rem 1.25rem' }}>September 15</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid var(--border-light)' }}>
                    <td style={{ padding: '1rem 1.25rem', fontWeight: 700, color: 'var(--primary)' }}>Form 1120</td>
                    <td style={{ padding: '1rem 1.25rem' }}>U.S. Corporation Income Tax Return (C-Corp)</td>
                    <td style={{ padding: '1rem 1.25rem' }}>April 15</td>
                    <td style={{ padding: '1rem 1.25rem' }}>October 15</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid var(--border-light)', background: 'var(--bg-main)' }}>
                    <td style={{ padding: '1rem 1.25rem', fontWeight: 700, color: 'var(--primary)' }}>Form 1041</td>
                    <td style={{ padding: '1rem 1.25rem' }}>U.S. Income Tax Return for Estates and Trusts</td>
                    <td style={{ padding: '1rem 1.25rem' }}>April 15</td>
                    <td style={{ padding: '1rem 1.25rem' }}>September 30</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid var(--border-light)' }}>
                    <td style={{ padding: '1rem 1.25rem', fontWeight: 700, color: 'var(--primary)' }}>Form 706</td>
                    <td style={{ padding: '1rem 1.25rem' }}>United States Estate (and Generation-Skipping Transfer)</td>
                    <td style={{ padding: '1rem 1.25rem' }}>9 months after date of death</td>
                    <td style={{ padding: '1rem 1.25rem' }}>6-month extension</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid var(--border-light)', background: 'var(--bg-main)' }}>
                    <td style={{ padding: '1rem 1.25rem', fontWeight: 700, color: 'var(--primary)' }}>Form 990</td>
                    <td style={{ padding: '1rem 1.25rem' }}>
                      Return of Organization Exempt From Income Tax (Non-Profit)
                    </td>
                    <td style={{ padding: '1rem 1.25rem' }}>15th day of 5th month</td>
                    <td style={{ padding: '1rem 1.25rem' }}>6-month extension</td>
                  </tr>
                  <tr>
                    <td style={{ padding: '1rem 1.25rem', fontWeight: 700, color: 'var(--primary)' }}>Form 709</td>
                    <td style={{ padding: '1rem 1.25rem' }}>United States Gift (and Generation-Skipping Transfer)</td>
                    <td style={{ padding: '1rem 1.25rem' }}>April 15</td>
                    <td style={{ padding: '1rem 1.25rem' }}>October 15</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Quick Helpful Links */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: '1.5rem' }}>
            <div
              style={{
                background: 'var(--bg-card)',
                padding: '2rem',
                borderRadius: 'var(--radius-lg)',
                border: '1px solid var(--border-light)',
                boxShadow: 'var(--shadow-sm)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
              }}
            >
              <div style={{ fontSize: '1.8rem', color: 'var(--primary)', marginBottom: '0.75rem' }}>
                <i className="fa-solid fa-magnifying-glass-dollar"></i>
              </div>
              <h4 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>Where&apos;s My Refund?</h4>
              <p style={{ fontSize: '0.95rem', marginBottom: '1.25rem' }}>
                Track the status of your federal income tax refund directly through the official IRS tracker.
              </p>
              <a
                href="https://www.irs.gov/refunds"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-red"
                style={{ fontSize: '0.9rem', padding: '0.5rem 1rem', marginTop: 'auto' }}
              >
                Check IRS Refund Status <i className="fa-solid fa-arrow-up-right-from-square"></i>
              </a>
            </div>

            <div
              style={{
                background: 'var(--bg-card)',
                padding: '2rem',
                borderRadius: 'var(--radius-lg)',
                border: '1px solid var(--border-light)',
                boxShadow: 'var(--shadow-sm)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
              }}
            >
              <div style={{ fontSize: '1.8rem', color: 'var(--primary)', marginBottom: '0.75rem' }}>
                <i className="fa-solid fa-building-columns"></i>
              </div>
              <h4 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>Texas Comptroller Portal</h4>
              <p style={{ fontSize: '0.95rem', marginBottom: '1.25rem' }}>
                File Texas franchise tax reports, sales tax returns, and verify Texas entity registration status.
              </p>
              <a
                href="https://comptroller.texas.gov/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-red"
                style={{ fontSize: '0.9rem', padding: '0.5rem 1rem', marginTop: 'auto' }}
              >
                Texas Comptroller <i className="fa-solid fa-arrow-up-right-from-square"></i>
              </a>
            </div>

            <div
              style={{
                background: 'var(--bg-card)',
                padding: '2rem',
                borderRadius: 'var(--radius-lg)',
                border: '1px solid var(--border-light)',
                boxShadow: 'var(--shadow-sm)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
              }}
            >
              <div style={{ fontSize: '1.8rem', color: 'var(--primary)', marginBottom: '0.75rem' }}>
                <i className="fa-solid fa-credit-card"></i>
              </div>
              <h4 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>IRS Direct Pay</h4>
              <p style={{ fontSize: '0.95rem', marginBottom: '1.25rem' }}>
                Pay your federal taxes or estimated tax payments directly from your checking or savings account.
              </p>
              <a
                href="https://www.irs.gov/payments"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-red"
                style={{ fontSize: '0.9rem', padding: '0.5rem 1rem', marginTop: 'auto' }}
              >
                Make IRS Payment <i className="fa-solid fa-arrow-up-right-from-square"></i>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
