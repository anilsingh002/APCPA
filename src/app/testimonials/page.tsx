import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Client Testimonials | Abhishek Patel, CPA, PLLC',
  description:
    'Read verified client testimonials and reviews for Abhishek Patel, CPA, PLLC from business owners and individuals across Texas, Oregon, Washington, and nationwide.',
  alternates: {
    canonical: '/testimonials',
  },
  openGraph: {
    title: 'Client Testimonials | Abhishek Patel, CPA, PLLC',
    description:
      'Verified client reviews for Abhishek Patel, CPA, PLLC from small businesses and individuals nationwide.',
    url: '/testimonials',
  },
};

interface Testimonial {
  name: string;
  role?: string;
  company: string;
  location: string;
  paragraphs: string[];
}

const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Amy Hoyt',
    company: 'Willamette Winter Services',
    location: 'Vancouver, WA',
    paragraphs: [
      'I had an excellent experience working with Abhishek Patel. I hesitated at first given we are not in the same location, but his expertise, knowledge, detail-oriented approach, and support made the location irrelevant. Abhi made the entire tax process stress-free for me. He took the time to understand the nuances, answer all my questions, ensured everything was filed accurately and on time, and found deductions that far exceeded what I had been told by a previous accountant. I felt confident that my taxes were in great hands. I highly recommend Abhishek Patel to anyone looking for a reliable and professional accountant who truly goes above and beyond!',
    ],
  },
  {
    name: 'Gary Bonnett',
    company: 'G2 Safety Solutions LLC',
    location: 'Tomball, TX',
    paragraphs: [
      'Abhishek is amazing. I always have trust issues when it comes to my money and financials, but not with Abhishek. He has my complete trust. Cares, understands my business and my family because he took the time to learn and dig deep. Can’t recommend him enough. Amazing and prompt service.',
    ],
  },
  {
    name: 'Libby Boland',
    company: 'Center for Addiction & Counseling',
    location: 'Salem, OR',
    paragraphs: [
      'I highly recommend Abhishek Patel, CPA, PLLC, who consistently delivers outstanding service. Abhi is friendly, approachable, and always available when I need support. The use of modern, efficient systems makes managing accounting affairs straightforward and stress-free. Every interaction is handled with the utmost professionalism and care. Five stars in every aspect! Thank you Abhi and team!',
      'I especially want to express my thanks to you for the exceptional assistance I received in tax preparation, both for our business and personal taxes. The problems we had prior to when you first took over our accounting were addressed quickly. Additionally, you worked extra hours to complete our taxes to allow us to meet several deadlines which were crucial to our business.',
      'We have been very satisfied and look forward to continuing to work with you.',
    ],
  },
  {
    name: 'Kim Sanders',
    role: 'President',
    company: 'WKR 1, INC.',
    location: 'Jefferson, OR',
    paragraphs: [
      'Thank you for great service. In fact, he is more than great—the service has been above and beyond what I have received in the past, as well as more than I ever expected. Abhi is thorough, patient, kind and diligent and love the tips and outside of the box thinking to enhance his client’s portfolio. He has gone the extra mile with working late night and early morning to keep my business on track and to allow for the time difference since I am in Oregon and he is in Texas. If you are looking for a great partner to keep your finances in check – Abhishek Patel is your guy!',
    ],
  },
  {
    name: 'Mitch Petty',
    company: 'Birch Creek Rentals',
    location: 'Austin, TX',
    paragraphs: [
      'Abhi is very thorough, knowledgeable, communicates promptly and does excellent work! I’m very pleased with his service and would highly recommend him.',
    ],
  },
  {
    name: 'Pamela Weaver',
    company: 'Pamela Marthaller, Inc.',
    location: 'Salem, OR',
    paragraphs: [
      'When our long time Accountant sold her practice to an out-of-state accountant, we were understandably skeptical, but Abhishek Patel quickly earned our trust. He has been prompt, professional, and consistently clear in explaining all transactions – even while working remotely. His attention to detail and flawless execution have truly put our minds at ease. We’re so happy with his ability and the level of service he provides. It’s been a smooth transition and we couldn’t be more pleased.',
    ],
  },
  {
    name: 'Marla Gatchet',
    role: 'Office Manager / Accounting',
    company: 'G&S MACHINE, INC',
    location: 'Keizer, OR',
    paragraphs: [
      'I was a little worried when our accountant of 30 years retired, but the transition to Abhishek Patel, CPA, PLLC was so smooth. There is a very fast turn-around from the time I submit payroll to it being done. If I ever have questions (or on occasion I may make a mistake) I am always able to just pick up the phone and someone answers, every single time! I would highly recommend them.',
    ],
  },
];

export default function TestimonialsPage() {
  return (
    <>
      {/* Page Banner */}
      <div
        className="page-banner"
        style={{
          background:
            "linear-gradient(rgba(15, 23, 42, 0.88), rgba(15, 23, 42, 0.85)), url('/assets/images/banner-mountains.jpg') center/cover no-repeat",
        }}
      >
        <div className="container text-center">
          <span
            className="section-eyebrow"
            style={{ background: 'rgba(220, 38, 38, 0.25)', color: '#fca5a5' }}
          >
            Client Reviews &amp; Trust
          </span>
          <h1 className="page-banner-title">Client Testimonials</h1>
          <p style={{ color: '#cbd5e1', maxWidth: '750px', margin: '0 auto', fontSize: '1.2rem' }}>
            Read what business owners and individual clients across Texas, Oregon, Washington, and nationwide say about
            working with Abhishek Patel, CPA, PLLC.
          </p>
        </div>
      </div>

      {/* Testimonials Grid Section */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header text-center">
            <span className="section-eyebrow">5-Star Client Experiences</span>
            <h2 className="section-title">Trusted Locally &amp; Remotely Nationwide</h2>
            <p className="section-subtitle">
              Our commitment to responsiveness, accuracy, and genuine personal care earns long-term client partnerships.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 360px), 1fr))',
              gap: '2rem',
            }}
          >
            {TESTIMONIALS.map((item) => (
              <article
                key={item.name}
                className="service-card"
                style={{ justifyContent: 'space-between' }}
              >
                <div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginBottom: '1.25rem',
                    }}
                  >
                    <div style={{ display: 'flex', gap: '0.25rem', color: 'var(--gold)', fontSize: '1.05rem' }}>
                      <i className="fa-solid fa-star"></i>
                      <i className="fa-solid fa-star"></i>
                      <i className="fa-solid fa-star"></i>
                      <i className="fa-solid fa-star"></i>
                      <i className="fa-solid fa-star"></i>
                    </div>
                    <i
                      className="fa-solid fa-quote-right"
                      style={{ fontSize: '1.6rem', color: 'var(--primary-light)', WebkitTextStroke: '1px var(--primary)' }}
                    ></i>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem', marginBottom: '1.75rem' }}>
                    {item.paragraphs.map((paragraph, idx) => (
                      <p
                        key={idx}
                        style={{
                          fontSize: '1.02rem',
                          lineHeight: 1.7,
                          color: 'var(--text-main)',
                          margin: 0,
                        }}
                      >
                        {idx === 0 ? '“' : ''}
                        {paragraph}
                        {idx === item.paragraphs.length - 1 ? '”' : ''}
                      </p>
                    ))}
                  </div>
                </div>

                <div
                  style={{
                    borderTop: '1px solid var(--border-light)',
                    paddingTop: '1.25rem',
                    display: 'grid',
                    gridTemplateColumns: 'minmax(0, 1fr) auto',
                    alignItems: 'center',
                    gap: '0.75rem 1rem',
                  }}
                >
                  <div style={{ minWidth: 0 }}>
                    <h3 style={{ fontSize: '1.15rem', color: 'var(--text-main)', marginBottom: '0.2rem' }}>
                      {item.name}
                    </h3>
                    <div style={{ fontSize: '0.92rem', fontWeight: 600, color: 'var(--primary-hover)' }}>
                      {item.role ? `${item.role}, ${item.company}` : item.company}
                    </div>
                  </div>
                  <span
                    style={{
                      background: 'var(--bg-alt)',
                      color: 'var(--text-main)',
                      padding: '0.3rem 0.75rem',
                      borderRadius: 'var(--radius-full)',
                      fontSize: '0.82rem',
                      fontWeight: 600,
                      whiteSpace: 'nowrap',
                      justifySelf: 'end',
                    }}
                  >
                    <i className="fa-solid fa-location-dot text-red"></i> {item.location}
                  </span>
                </div>
              </article>
            ))}
          </div>

          {/* CTA Box */}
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
              Ready to experience stress-free tax and accounting support?
            </h3>
            <p style={{ marginBottom: '1.5rem', maxWidth: '680px', marginLeft: 'auto', marginRight: 'auto' }}>
              Schedule a free consultation directly with Abhishek Patel, CPA, or call/text us to discuss how we can
              support your personal or business finances.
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
    </>
  );
}
