'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function TaxCountdown() {
  const [labelPrefix, setLabelPrefix] = useState('Upcoming Filing Deadline:');
  const [targetName, setTargetName] = useState(
    'April 15 (Individual Form 1040 & C-Corp Form 1120)'
  );
  const [timeLeft, setTimeLeft] = useState({ days: '--', hours: '--', mins: '--' });

  useEffect(() => {
    const now = new Date();
    const currentYear = now.getFullYear();

    const march15 = new Date(currentYear, 2, 15, 23, 59, 59);
    const april15 = new Date(currentYear, 3, 15, 23, 59, 59);
    const sept15 = new Date(currentYear, 8, 15, 23, 59, 59);
    const oct15 = new Date(currentYear, 9, 15, 23, 59, 59);

    let targetDate: Date;
    let nextLabelPrefix = 'Upcoming Filing Deadline:';
    let nextTargetName: string;

    if (now < march15) {
      targetDate = march15;
      nextTargetName = 'March 15 (Partnerships Form 1065 & S-Corps Form 1120-S)';
    } else if (now < april15) {
      targetDate = april15;
      nextTargetName = 'April 15 (Individuals Form 1040 & C-Corps Form 1120)';
    } else if (now < sept15) {
      targetDate = sept15;
      nextTargetName = 'September 15 (Extended Business Tax Returns)';
    } else if (now < oct15) {
      targetDate = oct15;
      nextTargetName = 'October 15 (Extended Individual Tax Returns)';
    } else {
      targetDate = new Date(currentYear + 1, 2, 15, 23, 59, 59);
      nextLabelPrefix = 'Upcoming Filing Deadline For Form 1065 & Form 1120-S:';
      nextTargetName = 'March 15 (Next Tax Season)';
    }

    setLabelPrefix(nextLabelPrefix);
    setTargetName(nextTargetName);

    function updateTimer() {
      const diff = targetDate.getTime() - new Date().getTime();
      if (diff <= 0) {
        setTimeLeft({ days: '00', hours: '00', mins: '00' });
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / 1000 / 60) % 60);

      setTimeLeft({
        days: days.toString().padStart(2, '0'),
        hours: hours.toString().padStart(2, '0'),
        mins: minutes.toString().padStart(2, '0'),
      });
    }

    updateTimer();
    const interval = setInterval(updateTimer, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="tax-deadline-ribbon">
      <div className="container">
        <div className="deadline-content">
          <div className="deadline-info">
            <span className="deadline-badge">
              <i className="fa-regular fa-clock"></i> Tax Alert
            </span>
            <div className="deadline-title" id="cd-label">
              {labelPrefix} <strong>{targetName}</strong>
            </div>
          </div>
          <div className="deadline-countdown">
            <div className="countdown-box">
              <div className="countdown-val" id="cd-days">
                {timeLeft.days}
              </div>
              <div className="countdown-unit">Days</div>
            </div>
            <div className="countdown-box">
              <div className="countdown-val" id="cd-hours">
                {timeLeft.hours}
              </div>
              <div className="countdown-unit">Hours</div>
            </div>
            <div className="countdown-box">
              <div className="countdown-val" id="cd-mins">
                {timeLeft.mins}
              </div>
              <div className="countdown-unit">Mins</div>
            </div>
            <Link
              href="/tax-center"
              className="btn btn-outline-white"
              style={{ padding: '0.45rem 1rem', fontSize: '0.9rem', marginLeft: '0.5rem' }}
            >
              View Deadlines <i className="fa-solid fa-arrow-right"></i>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
