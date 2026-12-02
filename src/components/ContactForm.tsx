'use client';

import { FormEvent, useRef, useState } from 'react';

interface ContactFormProps {
  variant?: 'home' | 'contact';
}

export default function ContactForm({ variant = 'home' }: ContactFormProps) {
  const isHome = variant === 'home';
  const formRef = useRef<HTMLFormElement>(null);
  const alertRef = useRef<HTMLDivElement>(null);
  const [submitting, setSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);

    setTimeout(() => {
      setSubmitting(false);
      formRef.current?.reset();
      setShowSuccess(true);

      setTimeout(() => {
        alertRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 0);

      setTimeout(() => {
        setShowSuccess(false);
      }, 6000);
    }, 900);
  };

  return (
    <div className="form-card">
      {!isHome && <span className="section-eyebrow">Quick Inquiry</span>}

      {isHome ? (
        <>
          <h3 style={{ fontSize: '1.6rem', marginBottom: '0.5rem', color: 'var(--secondary)' }}>
            Send Us A Message
          </h3>
          <p style={{ marginBottom: '1.75rem', fontSize: '1rem' }}>
            Fill out the form below and Abhishek Patel will respond promptly.
          </p>
        </>
      ) : (
        <>
          <h2 style={{ fontSize: '2rem', color: 'var(--secondary)', marginBottom: '0.5rem' }}>
            Send A Message
          </h2>
          <p style={{ marginBottom: '2rem', fontSize: '1.05rem' }}>
            Whether you have a specific question about your tax return or want to discuss ongoing accounting support,
            fill in the form below:
          </p>
        </>
      )}

      <div
        ref={alertRef}
        id="form-success-alert"
        style={{
          display: showSuccess ? 'block' : 'none',
          background: '#dcfce7',
          border: '1px solid #86efac',
          color: '#166534',
          padding: '1rem',
          borderRadius: 'var(--radius-sm)',
          marginBottom: '1.5rem',
          fontWeight: 600,
        }}
      >
        <i className="fa-solid fa-circle-check"></i>{' '}
        {isHome
          ? 'Thank you! Your message has been sent successfully. We will get back to you shortly.'
          : 'Thank you! Your message has been received. Abhishek Patel will contact you shortly.'}
      </div>

      <form ref={formRef} id="main-contact-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="contact-name" className="form-label">
            {isHome ? 'Your Name (Required):' : 'Full Name (Required):'}
          </label>
          <input
            type="text"
            id="contact-name"
            className="form-control"
            placeholder="John Doe"
            required
          />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <div className="form-group">
            <label htmlFor="contact-email" className="form-label">
              {isHome ? 'Email (Required):' : 'Email Address (Required):'}
            </label>
            <input
              type="email"
              id="contact-email"
              className="form-control"
              placeholder="john@example.com"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="contact-phone" className="form-label">
              Phone Number (Required):
            </label>
            <input
              type="tel"
              id="contact-phone"
              className="form-control"
              placeholder="(832) 555-0199"
              required
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="contact-source" className="form-label">
            How did you hear about us? (Required):
          </label>
          <select id="contact-source" className="form-control" required defaultValue="">
            <option value="">-- Please Select --</option>
            <option value="Referral">Client Referral</option>
            <option value="Google">Google Search</option>
            <option value="LinkedIn">LinkedIn</option>
            <option value="Local">{isHome ? 'Tomball / Houston Community' : 'Tomball / Houston Area'}</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="contact-service" className="form-label">
            {isHome ? 'What services can we help you with?' : 'Service Needed:'}
          </label>
          {isHome ? (
            <select id="contact-service" className="form-control" defaultValue="Tax Preparation">
              <option value="Tax Preparation">Tax Return Preparation &amp; Planning (1040, 1120, 1065)</option>
              <option value="QuickBooks Setup">QuickBooks Setup &amp; Implementation</option>
              <option value="Bookkeeping">Bookkeeping &amp; Accounting Support</option>
              <option value="Payroll & Reconciliations">Payroll &amp; Account Reconciliations</option>
              <option value="IRS Representation">IRS Notice Resolution &amp; Audit Defense</option>
              <option value="Business Formation">New Business Formation &amp; Consulting</option>
              <option value="Other">General Inquiry / Consultation</option>
            </select>
          ) : (
            <select id="contact-service" className="form-control" defaultValue="Tax Preparation">
              <option value="Tax Preparation">Tax Preparation (Individual 1040 / Business 1120 / 1065)</option>
              <option value="QuickBooks Setup">QuickBooks Implementation &amp; General Ledger Setup</option>
              <option value="Bookkeeping">Bookkeeping &amp; Financial Statement Preparation</option>
              <option value="Payroll & Reconciliations">Payroll &amp; Account Reconciliations</option>
              <option value="IRS Representation">IRS Representation &amp; Audit Relief</option>
              <option value="Business Formation">New Business Entity Formation</option>
              <option value="General Inquiry">General Question / Other</option>
            </select>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="contact-message" className="form-label">
            {isHome ? 'Briefly describe your situation or questions:' : 'Message / Details:'}
          </label>
          <textarea
            id="contact-message"
            className="form-control"
            rows={isHome ? 4 : 5}
            placeholder={
              isHome
                ? 'Tell us about your tax filing needs, business structure, or deadlines...'
                : 'Please describe what you are looking to accomplish or any specific tax questions you have...'
            }
          ></textarea>
        </div>

        <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%' }} disabled={submitting}>
          {submitting ? (
            'Sending Message...'
          ) : (
            <>
              <i className="fa-solid fa-paper-plane"></i>{' '}
              {isHome ? 'Send Message Directly to CPA' : 'Submit Inquiry'}
            </>
          )}
        </button>
      </form>
    </div>
  );
}
