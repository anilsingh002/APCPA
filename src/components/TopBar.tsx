export default function TopBar() {
  return (
    <div className="top-bar">
      <div className="container top-bar-inner">
        <div className="top-bar-left">
          <span className="top-badge-tx">Serving clients Nationwide</span>
          <span className="top-bar-item">
            <i className="fa-solid fa-phone-volume text-red" aria-hidden="true"></i>
            <strong>Call or Text:</strong>{' '}
            <a href="tel:+18609842150">(860) 984-2150</a>
          </span>
          <span className="top-bar-item">
            <i className="fa-solid fa-envelope text-red" aria-hidden="true"></i>
            <a href="mailto:apatel@apcpa.us">apatel@apcpa.us</a>
          </span>
          <span className="top-bar-item">
            <i className="fa-solid fa-location-dot text-red" aria-hidden="true"></i>
            <span>Tomball, TX 77377 (Houston Area)</span>
          </span>
        </div>
        <div className="top-bar-right">
          <a
            href="https://poplme.co/hash/xGXzN12v/1/s"
            target="_blank"
            rel="noopener noreferrer"
            className="top-bar-item"
            style={{ color: '#fca5a5' }}
          >
            <i className="fa-solid fa-id-card" aria-hidden="true"></i> Digital Business Card
          </a>
        </div>
      </div>
    </div>
  );
}
