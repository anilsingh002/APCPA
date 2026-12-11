'use client';

import { useState } from 'react';

const FILTERS = [
  { id: 'all', label: 'All Services' },
  { id: 'tax', label: 'Tax Preparation & Planning' },
  { id: 'quickbooks', label: 'Accounting Applications & QuickBooks' },
  { id: 'bookkeeping', label: 'Accounting/Bookkeeping' },
  { id: 'payroll', label: 'Payroll Processing' },
  { id: 'reconciliations', label: 'Account Reconciliations' },
  { id: 'irs', label: 'IRS Representation' },
  { id: 'formation', label: 'Business Formations' },
];

export default function ServicesList() {
  const [activeFilter, setActiveFilter] = useState('all');

  const isVisible = (category: string) => activeFilter === 'all' || activeFilter === category;

  return (
    <section className="section">
      <div className="container">
        <div
          style={{
            display: 'flex',
            gap: '0.75rem',
            justifyContent: 'center',
            flexWrap: 'wrap',
            marginBottom: '3.5rem',
          }}
        >
          {FILTERS.map((filter) => (
            <button
              key={filter.id}
              type="button"
              className={`service-filter-btn btn btn-outline-red${activeFilter === filter.id ? ' active' : ''}`}
              data-filter={filter.id}
              onClick={() => setActiveFilter(filter.id)}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Service Detail Cards Container */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
          {/* Section 1: Tax Preparation & Forms */}
          <div
            className="service-detail-item service-detail-card"
            data-category="tax"
            id="tax-preparation"
            style={{
              display: isVisible('tax') ? 'block' : 'none',
              background: 'var(--bg-card)',
              borderRadius: 'var(--radius-lg)',
              border: '1px solid var(--border-light)',
              boxShadow: 'var(--shadow-md)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
              <div
                style={{
                  width: '52px',
                  height: '52px',
                  background: 'var(--primary-light)',
                  color: 'var(--primary)',
                  borderRadius: 'var(--radius-md)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.5rem',
                }}
              >
                <i className="fa-solid fa-file-invoice-dollar" aria-hidden="true"></i>
              </div>
              <div>
                <h2 style={{ fontSize: '2rem', color: 'var(--secondary)', margin: 0 }}>
                  Tax Return Preparation &amp; Strategic Planning
                </h2>
                <span
                  style={{
                    color: 'var(--primary)',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    fontSize: '0.85rem',
                    letterSpacing: '0.05em',
                  }}
                >
                  Federal &amp; Multi-State Compliance
                </span>
              </div>
            </div>
            <p style={{ marginBottom: '1.5rem' }}>
              Taxes are often the single largest annual expenditure for individuals and business owners. We combine
              thorough compliance with forward-looking tax planning strategies to capture every eligible deduction,
              credit, and depreciation opportunity.
            </p>

            <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem', color: 'var(--secondary)' }}>
              Tax Forms &amp; Returns Prepared:
            </h3>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
                gap: '1.25rem',
              }}
            >
              <div
                style={{
                  background: 'var(--bg-alt)',
                  padding: '1.25rem',
                  borderRadius: 'var(--radius-md)',
                  borderLeft: '4px solid var(--primary)',
                }}
              >
                <h4 style={{ fontSize: '1.1rem', color: 'var(--secondary)', marginBottom: '0.35rem' }}>
                  Individual Tax Returns
                </h4>
                <p style={{ fontSize: '0.95rem', margin: 0 }}>
                  <strong>IRS Form 1040</strong> — W-2 income, capital gains, investments, rental real estate
                  properties, itemized deductions, and multi-state filings.
                </p>
              </div>
              <div
                style={{
                  background: 'var(--bg-alt)',
                  padding: '1.25rem',
                  borderRadius: 'var(--radius-md)',
                  borderLeft: '4px solid var(--primary)',
                }}
              >
                <h4 style={{ fontSize: '1.1rem', color: 'var(--secondary)', marginBottom: '0.35rem' }}>
                  Sole Proprietorships
                </h4>
                <p style={{ fontSize: '0.95rem', margin: 0 }}>
                  <strong>IRS Form Schedule C</strong> — Small business profit/loss reporting, home office deductions,
                  mileage, and self-employment tax minimization.
                </p>
              </div>
              <div
                style={{
                  background: 'var(--bg-alt)',
                  padding: '1.25rem',
                  borderRadius: 'var(--radius-md)',
                  borderLeft: '4px solid var(--primary)',
                }}
              >
                <h4 style={{ fontSize: '1.1rem', color: 'var(--secondary)', marginBottom: '0.35rem' }}>
                  Partnerships &amp; Multi-Member LLCs
                </h4>
                <p style={{ fontSize: '0.95rem', margin: 0 }}>
                  <strong>IRS Form 1065 &amp; Schedule K-1s</strong> — Partnership allocations, partner capital
                  accounts, basis calculations, and flow-through reporting.
                </p>
              </div>
              <div
                style={{
                  background: 'var(--bg-alt)',
                  padding: '1.25rem',
                  borderRadius: 'var(--radius-md)',
                  borderLeft: '4px solid var(--primary)',
                }}
              >
                <h4 style={{ fontSize: '1.1rem', color: 'var(--secondary)', marginBottom: '0.35rem' }}>
                  S-Corporations
                </h4>
                <p style={{ fontSize: '0.95rem', margin: 0 }}>
                  <strong>IRS Form 1120-S &amp; Schedule K-1s</strong> — Reasonable shareholder compensation planning,
                  flow-through tax savings, and distributions.
                </p>
              </div>
              <div
                style={{
                  background: 'var(--bg-alt)',
                  padding: '1.25rem',
                  borderRadius: 'var(--radius-md)',
                  borderLeft: '4px solid var(--primary)',
                }}
              >
                <h4 style={{ fontSize: '1.1rem', color: 'var(--secondary)', marginBottom: '0.35rem' }}>
                  C-Corporations
                </h4>
                <p style={{ fontSize: '0.95rem', margin: 0 }}>
                  <strong>IRS Form 1120</strong> — Corporate earnings taxation, dividend treatment, net operating loss
                  (NOL) carryforwards, and corporate credits.
                </p>
              </div>
              <div
                style={{
                  background: 'var(--bg-alt)',
                  padding: '1.25rem',
                  borderRadius: 'var(--radius-md)',
                  borderLeft: '4px solid var(--primary)',
                }}
              >
                <h4 style={{ fontSize: '1.1rem', color: 'var(--secondary)', marginBottom: '0.35rem' }}>
                  Trusts, Estates &amp; Non-Profits
                </h4>
                <p style={{ fontSize: '0.95rem', margin: 0 }}>
                  <strong>IRS Form 1041</strong> (Fiduciary/Trust), <strong>Form 706</strong> (Estate Tax),{' '}
                  <strong>Form 990</strong> (Not-For-Profit), and <strong>Form 709</strong> (Gift Tax).
                </p>
              </div>
            </div>
          </div>

          {/* Section 2: QuickBooks & Systems Implementation */}
          <div
            className="service-detail-item service-detail-card"
            data-category="quickbooks"
            id="quickbooks"
            style={{
              display: isVisible('quickbooks') ? 'block' : 'none',
              background: 'var(--bg-card)',
              borderRadius: 'var(--radius-lg)',
              border: '1px solid var(--border-light)',
              boxShadow: 'var(--shadow-md)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
              <div
                style={{
                  width: '52px',
                  height: '52px',
                  background: 'var(--primary-light)',
                  color: 'var(--primary)',
                  borderRadius: 'var(--radius-md)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.5rem',
                }}
              >
                <i className="fa-solid fa-laptop-code" aria-hidden="true"></i>
              </div>
              <div>
                <h2 style={{ fontSize: '2rem', color: 'var(--secondary)', margin: 0 }}>
                  Accounting Applications Implementation &amp; QuickBooks Setup
                </h2>
                <span
                  style={{
                    color: 'var(--primary)',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    fontSize: '0.85rem',
                    letterSpacing: '0.05em',
                  }}
                >
                  Streamlined System &amp; Workflow
                </span>
              </div>
            </div>
            <p style={{ marginBottom: '1.5rem' }}>
              QuickBooks is a key part of small business accounting, but when improperly configured, it results in
              inaccurate balances, erroneous tax filings, and lost deductions. We handle complete general ledger
              configuration and workflow engineering:
            </p>
            <ul
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
                gap: '1rem',
              }}
            >
              <li style={{ display: 'flex', gap: '0.75rem' }}>
                <i className="fa-solid fa-check text-red" aria-hidden="true"></i>{' '}
                <span>
                  <strong>General Ledger Setup:</strong> Configuring the backbone chart of accounts tailored to your
                  industry.
                </span>
              </li>
              <li style={{ display: 'flex', gap: '0.75rem' }}>
                <i className="fa-solid fa-check text-red" aria-hidden="true"></i>{' '}
                <span>
                  <strong>Process Automation:</strong> Establishing standardized invoicing, payment collection, and
                  expense categorization.
                </span>
              </li>
              <li style={{ display: 'flex', gap: '0.75rem' }}>
                <i className="fa-solid fa-check text-red" aria-hidden="true"></i>{' '}
                <span>
                  <strong>Bank Feeds &amp; Integrations:</strong> Linking merchant processors (Stripe, Square), credit
                  cards, and checking accounts.
                </span>
              </li>
              <li style={{ display: 'flex', gap: '0.75rem' }}>
                <i className="fa-solid fa-check text-red" aria-hidden="true"></i>{' '}
                <span>
                  <strong>Client Troubleshooting &amp; Training:</strong> Empowering you and your team with practical,
                  step-by-step guidance.
                </span>
              </li>
            </ul>
          </div>

          {/* Section 3: Accounting & Bookkeeping Support */}
          <div
            className="service-detail-item service-detail-card"
            data-category="bookkeeping"
            id="bookkeeping"
            style={{
              display: isVisible('bookkeeping') ? 'block' : 'none',
              background: 'var(--bg-card)',
              borderRadius: 'var(--radius-lg)',
              border: '1px solid var(--border-light)',
              boxShadow: 'var(--shadow-md)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
              <div
                style={{
                  width: '52px',
                  height: '52px',
                  background: 'var(--primary-light)',
                  color: 'var(--primary)',
                  borderRadius: 'var(--radius-md)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.5rem',
                }}
              >
                <i className="fa-solid fa-calculator" aria-hidden="true"></i>
              </div>
              <div>
                <h2 style={{ fontSize: '2rem', color: 'var(--secondary)', margin: 0 }}>
                  Accounting Support
                </h2>
                <span
                  style={{
                    color: 'var(--primary)',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    fontSize: '0.85rem',
                    letterSpacing: '0.05em',
                  }}
                >
                  Timely, Dependable Books
                </span>
              </div>
            </div>
            <p style={{ marginBottom: '1.5rem' }}>
              Also commonly referred to in the industry as <em>bookkeeping</em>, <em>write-up</em>, or{' '}
              <em>accounting support</em>. We keep your general ledger updated and balanced each month, providing you
              with clear executive-level financial reporting.
            </p>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
                gap: '1.25rem',
              }}
            >
              <div style={{ background: 'var(--bg-alt)', padding: '1.25rem', borderRadius: 'var(--radius-md)' }}>
                <h4 style={{ fontSize: '1.1rem', color: 'var(--secondary)', marginBottom: '0.35rem' }}>
                  Financial Statements
                </h4>
                <p style={{ fontSize: '0.95rem', margin: 0 }}>
                  Income Statement (P&amp;L), Balance Sheet, and Statement of Cash Flows generated on a monthly,
                  quarterly, or annual basis.
                </p>
              </div>
              <div style={{ background: 'var(--bg-alt)', padding: '1.25rem', borderRadius: 'var(--radius-md)' }}>
                <h4 style={{ fontSize: '1.1rem', color: 'var(--secondary)', marginBottom: '0.35rem' }}>
                  Financial Analysis
                </h4>
                <p style={{ fontSize: '0.95rem', margin: 0 }}>
                  Identifying cost trends, profit margin leaks, and budget variances to empower informed management
                  decisions.
                </p>
              </div>
              <div style={{ background: 'var(--bg-alt)', padding: '1.25rem', borderRadius: 'var(--radius-md)' }}>
                <h4 style={{ fontSize: '1.1rem', color: 'var(--secondary)', marginBottom: '0.35rem' }}>
                  Tax-Ready Closures
                </h4>
                <p style={{ fontSize: '0.95rem', margin: 0 }}>
                  Seamless year-end closing that flows effortlessly into your corporate tax returns with zero rush or
                  confusion.
                </p>
              </div>
            </div>
          </div>

          {/* Section 4: Payroll Processing */}
          <div
            className="service-detail-item service-detail-card"
            data-category="payroll"
            id="payroll"
            style={{
              display: isVisible('payroll') ? 'block' : 'none',
              background: 'var(--bg-card)',
              borderRadius: 'var(--radius-lg)',
              border: '1px solid var(--border-light)',
              boxShadow: 'var(--shadow-md)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
              <div
                style={{
                  width: '52px',
                  height: '52px',
                  background: 'var(--primary-light)',
                  color: 'var(--primary)',
                  borderRadius: 'var(--radius-md)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.5rem',
                }}
              >
                <i className="fa-solid fa-money-check-dollar" aria-hidden="true"></i>
              </div>
              <div>
                <h2 style={{ fontSize: '2rem', color: 'var(--secondary)', margin: 0 }}>
                  Payroll Processing
                </h2>
                <span
                  style={{
                    color: 'var(--primary)',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    fontSize: '0.85rem',
                    letterSpacing: '0.05em',
                  }}
                >
                  Timely &amp; Compliant Payroll
                </span>
              </div>
            </div>
            <p style={{ marginBottom: '1.5rem' }}>
              Core payroll functions that demand strict precision. We relieve you of payroll deadlines and ensure your
              pay runs, withholdings, and tax filings stay accurate and on schedule.
            </p>
            <ul
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
                gap: '1rem',
              }}
            >
              <li style={{ display: 'flex', gap: '0.75rem' }}>
                <i className="fa-solid fa-check text-red" aria-hidden="true"></i>{' '}
                <span>
                  <strong>Full Payroll Processing:</strong> Direct deposit, pay stub generation, payroll deductions,
                  and retirement contributions.
                </span>
              </li>
              <li style={{ display: 'flex', gap: '0.75rem' }}>
                <i className="fa-solid fa-check text-red" aria-hidden="true"></i>{' '}
                <span>
                  <strong>Payroll Tax Compliance:</strong> Timely filing of Federal Forms 941, 940, state unemployment,
                  and state withholding.
                </span>
              </li>
              <li style={{ display: 'flex', gap: '0.75rem' }}>
                <i className="fa-solid fa-check text-red" aria-hidden="true"></i>{' '}
                <span>
                  <strong>Year-End W-2 &amp; 1099 Filings:</strong> Preparation and timely filing of employee W-2s and
                  contractor 1099s.
                </span>
              </li>
            </ul>
          </div>

          {/* Section 5: Account Reconciliations */}
          <div
            className="service-detail-item service-detail-card"
            data-category="reconciliations"
            id="reconciliations"
            style={{
              display: isVisible('reconciliations') ? 'block' : 'none',
              background: 'var(--bg-card)',
              borderRadius: 'var(--radius-lg)',
              border: '1px solid var(--border-light)',
              boxShadow: 'var(--shadow-md)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
              <div
                style={{
                  width: '52px',
                  height: '52px',
                  background: 'var(--primary-light)',
                  color: 'var(--primary)',
                  borderRadius: 'var(--radius-md)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.5rem',
                }}
              >
                <i className="fa-solid fa-scale-balanced" aria-hidden="true"></i>
              </div>
              <div>
                <h2 style={{ fontSize: '2rem', color: 'var(--secondary)', margin: 0 }}>
                  Account Reconciliations
                </h2>
                <span
                  style={{
                    color: 'var(--primary)',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    fontSize: '0.85rem',
                    letterSpacing: '0.05em',
                  }}
                >
                  Accuracy &amp; Internal Controls
                </span>
              </div>
            </div>
            <p style={{ marginBottom: '1.5rem' }}>
              Meticulous reconciliations to ensure every bank and credit card transaction matches your general ledger
              down to the penny, protecting your business from discrepancies and fraud.
            </p>
            <ul
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
                gap: '1rem',
              }}
            >
              <li style={{ display: 'flex', gap: '0.75rem' }}>
                <i className="fa-solid fa-check text-red" aria-hidden="true"></i>{' '}
                <span>
                  <strong>Bank &amp; Credit Card Reconciliations:</strong> Monthly matching to spot missed expenses,
                  duplicate charges, or unauthorized activity.
                </span>
              </li>
              <li style={{ display: 'flex', gap: '0.75rem' }}>
                <i className="fa-solid fa-check text-red" aria-hidden="true"></i>{' '}
                <span>
                  <strong>Accounts Payable:</strong> Systematic recording and tracking of vendor invoices and cash flow
                  scheduling.
                </span>
              </li>
              <li style={{ display: 'flex', gap: '0.75rem' }}>
                <i className="fa-solid fa-check text-red" aria-hidden="true"></i>{' '}
                <span>
                  <strong>General Ledger Verification:</strong> Ongoing balance sheet tie-outs and discrepancy
                  resolution for clean, audit-ready records.
                </span>
              </li>
            </ul>
          </div>

          {/* Section 5: IRS Representation & Audit Relief */}
          <div
            className="service-detail-item service-detail-card"
            data-category="irs"
            id="irs-representation"
            style={{
              display: isVisible('irs') ? 'block' : 'none',
              background: 'var(--bg-card)',
              borderRadius: 'var(--radius-lg)',
              border: '1px solid var(--border-light)',
              boxShadow: 'var(--shadow-md)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
              <div
                style={{
                  width: '52px',
                  height: '52px',
                  background: 'var(--primary-light)',
                  color: 'var(--primary)',
                  borderRadius: 'var(--radius-md)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.5rem',
                }}
              >
                <i className="fa-solid fa-shield-halved" aria-hidden="true"></i>
              </div>
              <div>
                <h2 style={{ fontSize: '2rem', color: 'var(--secondary)', margin: 0 }}>
                  IRS Representation &amp; Problem Resolution
                </h2>
                <span
                  style={{
                    color: 'var(--primary)',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    fontSize: '0.85rem',
                    letterSpacing: '0.05em',
                  }}
                >
                  Licensed CPA Representation
                </span>
              </div>
            </div>
            <p style={{ marginBottom: '1.5rem' }}>
              Dealing with the Internal Revenue Service (IRS) or state revenue departments can be intimidating and
              stressful. As a licensed CPA, Abhishek Patel possesses full representation rights to speak directly with
              IRS agents on your behalf.
            </p>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
                gap: '1.25rem',
              }}
            >
              <div style={{ background: 'var(--bg-alt)', padding: '1.25rem', borderRadius: 'var(--radius-md)' }}>
                <h4 style={{ fontSize: '1.1rem', color: 'var(--secondary)', marginBottom: '0.35rem' }}>
                  IRS Notice Defense
                </h4>
                <p style={{ fontSize: '0.95rem', margin: 0 }}>
                  Deciphering CP2000, CP504, and other IRS letters, correcting errors, and submitting formal responses.
                </p>
              </div>
              <div style={{ background: 'var(--bg-alt)', padding: '1.25rem', borderRadius: 'var(--radius-md)' }}>
                <h4 style={{ fontSize: '1.1rem', color: 'var(--secondary)', marginBottom: '0.35rem' }}>
                  Penalty Abatement
                </h4>
                <p style={{ fontSize: '0.95rem', margin: 0 }}>
                  Requesting removal or reduction of penalties due to reasonable cause or first-time penalty abatement
                  criteria.
                </p>
              </div>
              <div style={{ background: 'var(--bg-alt)', padding: '1.25rem', borderRadius: 'var(--radius-md)' }}>
                <h4 style={{ fontSize: '1.1rem', color: 'var(--secondary)', marginBottom: '0.35rem' }}>
                  Back Tax Filings
                </h4>
                <p style={{ fontSize: '0.95rem', margin: 0 }}>
                  Bringing prior unfiled tax years into full IRS compliance and negotiating structured installment plans.
                </p>
              </div>
            </div>
          </div>

          {/* Section 6: Business Formations & Consultation */}
          <div
            className="service-detail-item service-detail-card"
            data-category="formation"
            id="business-formations"
            style={{
              display: isVisible('formation') ? 'block' : 'none',
              background: 'var(--bg-card)',
              borderRadius: 'var(--radius-lg)',
              border: '1px solid var(--border-light)',
              boxShadow: 'var(--shadow-md)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
              <div
                style={{
                  width: '52px',
                  height: '52px',
                  background: 'var(--primary-light)',
                  color: 'var(--primary)',
                  borderRadius: 'var(--radius-md)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.5rem',
                }}
              >
                <i className="fa-solid fa-chart-line" aria-hidden="true"></i>
              </div>
              <div>
                <h2 style={{ fontSize: '2rem', color: 'var(--secondary)', margin: 0 }}>
                  Business Formations &amp; Strategic Advisory
                </h2>
                <span
                  style={{
                    color: 'var(--primary)',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    fontSize: '0.85rem',
                    letterSpacing: '0.05em',
                  }}
                >
                  Entity Selection &amp; Tax Structuring
                </span>
              </div>
            </div>
            <p style={{ marginBottom: '1.5rem' }}>
              Starting off with the wrong legal or tax structure can cost thousands in unnecessary self-employment taxes
              or double taxation. We evaluate your revenue model, risk factors, and long-term goals to set up the ideal
              structure:
            </p>
            <ul
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
                gap: '1rem',
              }}
            >
              <li style={{ display: 'flex', gap: '0.75rem' }}>
                <i className="fa-solid fa-check text-red" aria-hidden="true"></i>{' '}
                <span>
                  <strong>Entity Comparison:</strong> Detailed analysis between Sole Proprietorship, Partnership,
                  S-Corporation, and C-Corporation.
                </span>
              </li>
              <li style={{ display: 'flex', gap: '0.75rem' }}>
                <i className="fa-solid fa-check text-red" aria-hidden="true"></i>{' '}
                <span>
                  <strong>EIN &amp; State Registrations:</strong> Securing Federal Employer Identification Numbers and
                  Texas State tax registrations.
                </span>
              </li>
              <li style={{ display: 'flex', gap: '0.75rem' }}>
                <i className="fa-solid fa-check text-red" aria-hidden="true"></i>{' '}
                <span>
                  <strong>S-Election Filings:</strong> Timely submission of IRS Form 2553 for qualified LLCs seeking
                  S-Corp tax status.
                </span>
              </li>
              <li style={{ display: 'flex', gap: '0.75rem' }}>
                <i className="fa-solid fa-check text-red" aria-hidden="true"></i>{' '}
                <span>
                  <strong>Accounting Setup:</strong> Implementing QuickBooks and chart of accounts from day one.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
