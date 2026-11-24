/**
 * Abhishek Patel, CPA, PLLC
 * Interactive Script: Dynamic Text, Sticky Header, Countdown & Modals
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Sticky Header Freeze & Scroll Enhancements
  const header = document.querySelector('.main-header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header?.classList.add('scrolled');
    } else {
      header?.classList.remove('scrolled');
    }
  });

  // 2. Mobile Menu Toggle
  const mobileToggle = document.querySelector('.mobile-toggle');
  const navMenu = document.querySelector('.nav-menu');
  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      navMenu.classList.toggle('open');
      const isOpen = navMenu.classList.contains('open');
      mobileToggle.innerHTML = isOpen ? '✕' : '☰';
      mobileToggle.setAttribute('aria-expanded', isOpen);
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (!navMenu.contains(e.target) && !mobileToggle.contains(e.target) && navMenu.classList.contains('open')) {
        navMenu.classList.remove('open');
        mobileToggle.innerHTML = '☰';
      }
    });
  }

  // 3. Dynamic Typing / Rotating Text in Hero Banner
  const typingElement = document.getElementById('typing-text');
  if (typingElement) {
    const phrases = [
      "Serving Clients Remotely Nationwide from Tomball, TX",
      "Proactive Tax Preparation for Individuals & Small Businesses",
      "QuickBooks Setup, Configuration & Bookkeeping Support",
      "IRS Representation, Audit Support & Penalty Relief",
      "Financial Analysis, Payroll & Year-Round Accounting"
    ];
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 70;

    function typeLoop() {
      const currentPhrase = phrases[phraseIndex];
      if (isDeleting) {
        typingElement.textContent = currentPhrase.substring(0, charIndex - 1);
        charIndex--;
        typingSpeed = 35;
      } else {
        typingElement.textContent = currentPhrase.substring(0, charIndex + 1);
        charIndex++;
        typingSpeed = 70;
      }

      if (!isDeleting && charIndex === currentPhrase.length) {
        // Pause at end of phrase
        isDeleting = true;
        typingSpeed = 2200;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        typingSpeed = 400;
      }

      setTimeout(typeLoop, typingSpeed);
    }

    typeLoop();
  }

  // 4. Dynamic Tax Season Countdown (March 15 & April 15)
  function initTaxCountdown() {
    const daysEl = document.getElementById('cd-days');
    const hoursEl = document.getElementById('cd-hours');
    const minsEl = document.getElementById('cd-mins');
    const labelEl = document.getElementById('cd-label');

    if (!daysEl || !hoursEl || !minsEl) return;

    const now = new Date();
    const currentYear = now.getFullYear();

    // Deadlines: March 15 (Partnerships & S-Corps), April 15 (Individuals & C-Corps)
    const march15 = new Date(currentYear, 2, 15, 23, 59, 59);
    const april15 = new Date(currentYear, 3, 15, 23, 59, 59);
    const sept15 = new Date(currentYear, 8, 15, 23, 59, 59);
    const oct15 = new Date(currentYear, 9, 15, 23, 59, 59);

    let targetDate, targetName;
    if (now < march15) {
      targetDate = march15;
      targetName = "March 15 (Partnerships Form 1065 & S-Corps Form 1120-S)";
    } else if (now < april15) {
      targetDate = april15;
      targetName = "April 15 (Individuals Form 1040 & C-Corps Form 1120)";
    } else if (now < sept15) {
      targetDate = sept15;
      targetName = "September 15 (Extended Business Tax Returns)";
    } else if (now < oct15) {
      targetDate = oct15;
      targetName = "October 15 (Extended Individual Tax Returns)";
    } else {
      targetDate = new Date(currentYear + 1, 2, 15, 23, 59, 59);
      targetName = "March 15 (Next Tax Season)";
    }

    if (labelEl) {
      labelEl.innerHTML = `Upcoming Filing Deadline: <strong>${targetName}</strong>`;
    }

    function updateTimer() {
      const diff = targetDate - new Date();
      if (diff <= 0) {
        daysEl.textContent = '00';
        hoursEl.textContent = '00';
        minsEl.textContent = '00';
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / 1000 / 60) % 60);

      daysEl.textContent = days.toString().padStart(2, '0');
      hoursEl.textContent = hours.toString().padStart(2, '0');
      minsEl.textContent = minutes.toString().padStart(2, '0');
    }

    updateTimer();
    setInterval(updateTimer, 60000);
  }
  initTaxCountdown();

  // 5. Contact Form Handler (Client feedback simulation)
  const contactForm = document.getElementById('main-contact-form');
  const formSuccessAlert = document.getElementById('form-success-alert');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;

      submitBtn.disabled = true;
      submitBtn.innerHTML = 'Sending Message...';

      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
        contactForm.reset();
        if (formSuccessAlert) {
          formSuccessAlert.style.display = 'block';
          formSuccessAlert.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          setTimeout(() => {
            formSuccessAlert.style.display = 'none';
          }, 6000);
        }
      }, 900);
    });
  }

  // 6. Services Filter Tabs (if present on services page)
  const filterBtns = document.querySelectorAll('.service-filter-btn');
  const serviceCards = document.querySelectorAll('.service-detail-item');

  if (filterBtns.length > 0 && serviceCards.length > 0) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filterVal = btn.getAttribute('data-filter');

        serviceCards.forEach(card => {
          if (filterVal === 'all' || card.getAttribute('data-category') === filterVal) {
            card.style.display = 'block';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }
});
