'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        menuOpen &&
        navRef.current &&
        toggleRef.current &&
        !navRef.current.contains(target) &&
        !toggleRef.current.contains(target)
      ) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [menuOpen]);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const navItems = [
    { href: '/', label: 'Home' },
    { href: '/services', label: 'Services' },
    { href: '/tax-center', label: 'Tax Center' },
    { href: '/about', label: 'About Me' },
    { href: '/contact', label: 'Contact' },
    { href: '/testimonials', label: 'Testimonials' },
  ];

  return (
    <header className={`main-header${scrolled ? ' scrolled' : ''}`}>
      <div className="header-container">
        <Link href="/" className="brand-wrapper" title="Abhishek Patel, CPA, PLLC">
          <picture>
            <source srcSet="/assets/images/logo-header.webp" type="image/webp" />
            <img
              src="/assets/images/logo.png"
              alt="Abhishek Patel, CPA, PLLC Logo"
              width={384}
              height={384}
              decoding="async"
              fetchPriority="high"
              className="brand-logo"
            />
          </picture>
          <div className="brand-text-singleline">
            <span className="brand-title">
              Abhishek Patel, <span className="accent-patel">CPA</span>, PLLC
            </span>
            <span className="brand-tagline">Serving with Integrity &amp; Excellence</span>
          </div>
        </Link>

        <nav
          id="primary-navigation"
          ref={navRef}
          aria-label="Primary Navigation"
          className={`nav-menu${menuOpen ? ' open' : ''}`}
        >
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'page' : undefined}
                className={`nav-link${isActive ? ' active' : ''}`}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="header-actions">
          <a
            href="https://apcpa.imaginetime.com"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-client-login"
            title="Secure Client Portal Login"
          >
            <i className="fa-solid fa-lock" aria-hidden="true"></i> Client Login
          </a>

          <button
            ref={toggleRef}
            className="mobile-toggle"
            aria-label="Toggle Navigation"
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      <div className="header-contact-bar">
        <div className="header-contact-inner">
          <a href="tel:+18609842150" className="header-contact-item header-contact-phone">
            <i className="fa-solid fa-comments" aria-hidden="true"></i>
            <span className="header-contact-label">Call or Text:</span>
            <span className="header-contact-value">(860) 984-2150</span>
          </a>
          <span className="header-contact-divider" aria-hidden="true">
            •
          </span>
          <a href="mailto:apatel@apcpa.us" className="header-contact-item header-contact-email">
            <i className="fa-solid fa-envelope" aria-hidden="true"></i>
            <span>apatel@apcpa.us</span>
          </a>
        </div>
      </div>
    </header>
  );
}
