'use client';

import { useEffect, useState } from 'react';

const PHRASES = [
  'Serving Clients Remotely Nationwide from Tomball, TX',
  'Proactive Tax Preparation for Individuals & Small Businesses',
  'QuickBooks Setup, Configuration & Bookkeeping Support',
  'IRS Representation, Audit Support & Penalty Relief',
  'Financial Analysis, Payroll & Year-Round Accounting',
];

export default function TypingText() {
  const [text, setText] = useState('');

  useEffect(() => {
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let timerId: ReturnType<typeof setTimeout>;

    function typeLoop() {
      const currentPhrase = PHRASES[phraseIndex];
      let typingSpeed = 70;

      if (isDeleting) {
        charIndex--;
        setText(currentPhrase.substring(0, charIndex));
        typingSpeed = 35;
      } else {
        charIndex++;
        setText(currentPhrase.substring(0, charIndex));
        typingSpeed = 70;
      }

      if (!isDeleting && charIndex === currentPhrase.length) {
        isDeleting = true;
        typingSpeed = 2200;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % PHRASES.length;
        typingSpeed = 400;
      }

      timerId = setTimeout(typeLoop, typingSpeed);
    }

    typeLoop();

    return () => clearTimeout(timerId);
  }, []);

  return (
    <div className="dynamic-text-wrapper">
      <span id="typing-text">{text}</span>
      <span className="typing-cursor"></span>
    </div>
  );
}
