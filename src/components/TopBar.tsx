export default function TopBar() {
  return (
    <div className="top-bar">
      <div className="container top-bar-inner">
        <div className="top-bar-left">
          <span className="top-bar-item">
            <i className="fa-solid fa-phone-volume text-red"></i>
            <strong>Call or Text:</strong>{' '}
            <a href="tel:+18609842150">(860) 984-2150</a>
          </span>
          <span className="top-bar-item">
            <i className="fa-solid fa-envelope text-red"></i>
            <a href="mailto:apatel@apcpa.us">apatel@apcpa.us</a>
          </span>
          <span className="top-bar-item">
            <i className="fa-solid fa-location-dot text-red"></i>
            <span>Tomball, TX 77377 (Houston Area)</span>
          </span>
        </div>
        <div className="top-bar-right">
          <span className="top-badge-tx">Serving TX, CA, WA, OR, AZ &amp; Nationwide</span>
          <a
            href="https://poplme.co/hash/xGXzN12v/1/s"
            target="_blank"
            rel="noopener noreferrer"
            className="top-bar-item"
            style={{ color: '#fca5a5' }}
          >
            <i className="fa-solid fa-id-card"></i> Digital Business Card
          </a>
        </div>
      </div>
    </div>
  );
}
