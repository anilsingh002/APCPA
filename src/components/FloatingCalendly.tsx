export default function FloatingCalendly() {
  return (
    <div className="floating-calendly-widget">
      <a
        href="https://calendly.com/apcpaus/free-consultation"
        target="_blank"
        rel="noopener noreferrer"
        className="btn-floating-calendly"
        title="Schedule A Free Consultation"
      >
        <i className="fa-regular fa-calendar-check" aria-hidden="true" style={{ fontSize: '1.25rem' }}></i>
        <span>Schedule Free Consultation</span>
      </a>
    </div>
  );
}
