import React, { useEffect, useRef, useState } from 'react';
import { NAV_LINKS, SITE_CONFIG } from '../data/siteData';
import { MenuIcon, PhoneIcon } from './Icons';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleBtnRef = useRef(null);

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
        toggleBtnRef.current?.focus();
      }
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  const waQuickUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    'Hello Sastha Educational Service, I need free admission counselling.'
  )}`;

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="#top" className="brand" aria-label="Sastha Educational Service and Construction Home">
          <img
            src="images/logo-128.webp"
            srcSet="images/logo-128.webp 128w, images/logo-256.webp 256w"
            sizes="44px"
            width="128"
            height="153"
            alt="Sastha Educational Service & Construction Logo"
            className="brand-logo"
          />
          <span className="brand-text">
            <span className="brand-name">{SITE_CONFIG.brandShort}</span>
            <span className="brand-tag">{SITE_CONFIG.tagline}</span>
          </span>
        </a>

        <nav className="nav-desktop" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <a href={`tel:+91${SITE_CONFIG.primaryPhone}`} className="btn btn-primary btn-sm header-call-btn">
            <PhoneIcon size={18} />
            Call Now
          </a>
          <button
            ref={toggleBtnRef}
            id="menu-toggle"
            className="menu-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-drawer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <MenuIcon isOpen={menuOpen} />
          </button>
        </div>
      </div>

      <div id="mobile-drawer" className={`mobile-drawer${menuOpen ? ' is-open' : ''}`}>
        <nav aria-label="Mobile navigation">
          <ul className="mobile-nav-list">
            <li><a href="#courses" className="mobile-nav-link" onClick={() => setMenuOpen(false)}>Courses We Help With</a></li>
            <li><a href="#zones" className="mobile-nav-link" onClick={() => setMenuOpen(false)}>College Zones</a></li>
            <li><a href="#why-us" className="mobile-nav-link" onClick={() => setMenuOpen(false)}>Why Choose Us</a></li>
            <li><a href="#how-it-works" className="mobile-nav-link" onClick={() => setMenuOpen(false)}>How It Works</a></li>
            <li><a href="#construction" className="mobile-nav-link" onClick={() => setMenuOpen(false)}>Construction Services</a></li>
            <li><a href="#faq" className="mobile-nav-link" onClick={() => setMenuOpen(false)}>FAQ</a></li>
            <li><a href="#enquiry" className="mobile-nav-link" onClick={() => setMenuOpen(false)}>Free Enquiry Form</a></li>
            <li><a href="#contact" className="mobile-nav-link" onClick={() => setMenuOpen(false)}>Office Address &amp; Map</a></li>
          </ul>
        </nav>
        <div className="mobile-drawer-ctas">
          <a href={`tel:+91${SITE_CONFIG.primaryPhone}`} className="btn btn-primary">
            Call {SITE_CONFIG.primaryPhone}
          </a>
          <a href={waQuickUrl} target="_blank" rel="noopener noreferrer" className="btn btn-green">
            WhatsApp Us
          </a>
        </div>
      </div>
    </header>
  );
}
