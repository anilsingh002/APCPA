import ServicesList from '@/components/ServicesList';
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
  title: 'Tax Preparation, QuickBooks & CPA Services | Abhishek Patel, CPA',
  description:
    'Explore full-service tax preparation (Forms 1040, 1065, 1120, 1120-S, 1041, 706, 990), QuickBooks setup, bookkeeping, payroll, and IRS representation.',
  path: '/services',
  keywords: [
    'Tax Return Preparation Tomball TX',
    'Form 1040 1065 1120S CPA',
    'QuickBooks Setup & Training',
    'Accounting Applications Implementation',
    'Accounting Support Texas',
    'Payroll Processing CPA',
    'Account Reconciliations CPA',
    'IRS Audit Representation',
    'LLC S-Corp Formation Texas',
  ],
  ogTitle: 'CPA Services | Abhishek Patel, CPA, PLLC',
  ogDescription:
    'Individual & business tax preparation, QuickBooks setup, bookkeeping, payroll, business formation, and IRS representation.',
});

const servicesJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${SITE_URL}/services/#webpage`,
      url: `${SITE_URL}/services`,
      name: 'Comprehensive CPA Services | Abhishek Patel, CPA, PLLC',
      description:
        'Tax return preparation and strategic planning, accounting applications implementation & QuickBooks setup, accounting support, payroll processing, account reconciliations, IRS representation, and business formations.',
      isPartOf: { '@id': WEBSITE_ID },
      about: { '@id': ORGANIZATION_ID },
      inLanguage: 'en-US',
    },
    buildBreadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: 'Services', path: '/services' },
    ]),
    {
      '@type': 'ItemList',
      '@id': `${SITE_URL}/services/#servicelist`,
      name: 'CPA Services Offered by Abhishek Patel, CPA, PLLC',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          item: {
            '@type': 'Service',
            name: 'Tax Return Preparation & Strategic Planning',
            description:
              'Federal and multi-state tax return preparation for Forms 1040, Schedule C, 1065, 1120-S, 1120, 1041, 706, 990, and 709.',
            provider: { '@id': ORGANIZATION_ID },
            url: `${SITE_URL}/services#tax-preparation`,
          },
        },
        {
          '@type': 'ListItem',
          position: 2,
          item: {
            '@type': 'Service',
            name: 'Accounting Applications Implementation & QuickBooks Setup',
            description:
              'QuickBooks Online and Desktop setup, general ledger and chart of accounts configuration, workflow automation, bank integrations, and client training.',
            provider: { '@id': ORGANIZATION_ID },
            url: `${SITE_URL}/services#quickbooks`,
          },
        },
        {
          '@type': 'ListItem',
          position: 3,
          item: {
            '@type': 'Service',
            name: 'Accounting Support',
            description:
              'Monthly and quarterly bookkeeping, financial statements (P&L, Balance Sheet, Cash Flows), financial analysis, and tax-ready year-end closures.',
            provider: { '@id': ORGANIZATION_ID },
            url: `${SITE_URL}/services#bookkeeping`,
          },
        },
        {
          '@type': 'ListItem',
          position: 4,
          item: {
            '@type': 'Service',
            name: 'Payroll Processing',
            description:
              'Full payroll processing, Forms 941 and 940 compliance, and W-2 and 1099 year-end filings.',
            provider: { '@id': ORGANIZATION_ID },
            url: `${SITE_URL}/services#payroll`,
          },
        },
        {
          '@type': 'ListItem',
          position: 5,
          item: {
            '@type': 'Service',
            name: 'Account Reconciliations',
            description:
              'Bank and credit card reconciliations, general ledger verification, and accounts payable management.',
            provider: { '@id': ORGANIZATION_ID },
            url: `${SITE_URL}/services#reconciliations`,
          },
        },
        {
          '@type': 'ListItem',
          position: 6,
          item: {
            '@type': 'Service',
            name: 'IRS Representation & Problem Resolution',
            description:
              'Licensed CPA representation for IRS audits, CP2000 and CP504 notice defense, penalty abatement, unfiled back tax returns, and installment agreements.',
            provider: { '@id': ORGANIZATION_ID },
            url: `${SITE_URL}/services#irs-representation`,
          },
        },
        {
          '@type': 'ListItem',
          position: 7,
          item: {
            '@type': 'Service',
            name: 'Business Formations & Strategic Advisory',
            description:
              'Entity selection and formation for Sole Proprietorship, LLC, Partnership, S-Corp (Form 2553), and C-Corp, plus EIN and Texas tax ID registration.',
            provider: { '@id': ORGANIZATION_ID },
            url: `${SITE_URL}/services#business-formations`,
          },
        },
      ],
    },
    buildFaqJsonLd('/services', [
      {
        question: 'Which IRS tax forms does Abhishek Patel, CPA prepare?',
        answer:
          'We prepare Individual Form 1040, Sole Proprietorship Schedule C, Partnership Form 1065 and Schedule K-1s, S-Corporation Form 1120-S and Schedule K-1s, C-Corporation Form 1120, Trust and Estate Forms 1041 and 706, Non-Profit Form 990, and Gift Tax Form 709 across federal and multi-state filings.',
      },
      {
        question: 'Do you set up and train clients on QuickBooks Online and QuickBooks Desktop?',
        answer:
          'Yes. We handle QuickBooks Online and Desktop setup, custom chart of accounts and general ledger architecture, invoicing and expense workflows, Stripe/Square and bank feed integrations, and one-on-one client training.',
      },
      {
        question: 'Can you help form an LLC or elect S-Corporation tax status?',
        answer:
          'Yes. We compare Sole Proprietorship, LLC, Partnership, S-Corp, and C-Corp structures, secure Federal EIN and Texas state tax ID registrations, file IRS Form 2553 S-elections, and set up QuickBooks from day one.',
      },
      {
        question: 'What is included in your Payroll Processing and Account Reconciliations services?',
        answer:
          'Payroll Processing includes direct deposit, pay stub generation, payroll deductions, Federal Forms 941 and 940, state withholding and unemployment filings, and year-end W-2 and 1099 filings. Account Reconciliations includes monthly bank and credit card matching, accounts payable tracking, and general ledger verification.',
      },
    ]),
  ],
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={servicesJsonLd} />
      {/* Page Banner */}
      <div className="page-banner page-banner--mountains">
        <div className="container text-center">
          <span
            className="section-eyebrow"
            style={{ background: 'rgba(220, 38, 38, 0.25)', color: '#fca5a5' }}
          >
            Our Capabilities
          </span>
          <h1 className="page-banner-title">Comprehensive CPA Services</h1>
          <p style={{ color: '#cbd5e1', maxWidth: '750px', margin: '0 auto', fontSize: '1.2rem' }}>
            From individual tax returns to complex corporate entities, QuickBooks implementations, and IRS defense, we
            provide meticulous, personalized financial solutions.
          </p>
        </div>
      </div>

      <ServicesList />
    </>
  );
}
