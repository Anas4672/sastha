import React from 'react';
import { SITE_CONFIG } from '../data/siteData';
import { SocialIcon, WhatsAppIcon } from './Icons';

export default function Footer({ onSelectZone }) {
  const { socialLinks } = SITE_CONFIG;

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="footer-brand">
              <img
                src="images/logo-128.webp"
                srcSet="images/logo-128.webp 128w, images/logo-256.webp 256w"
                sizes="54px"
                width="128"
                height="153"
                loading="lazy"
                decoding="async"
                alt="Sastha Logo"
                className="footer-logo"
              />
              <div>
                <strong className="footer-brand-name">{SITE_CONFIG.brandFull}</strong>
                <span className="footer-brand-sub">{SITE_CONFIG.locationShort}</span>
              </div>
            </div>
            <p className="footer-summary">
              Free career counselling &amp; college admission guidance across Tamil Nadu, plus residential construction services in Chinnasalem.
            </p>
            <div className="social-row">
              <a
                href={`https://wa.me/${SITE_CONFIG.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="social-btn"
                aria-label="WhatsApp Sastha"
              >
                <WhatsAppIcon size={20} />
              </a>
              <a
                href={socialLinks.instagram || '#contact'}
                target={socialLinks.instagram ? '_blank' : undefined}
                rel={socialLinks.instagram ? 'noopener noreferrer' : undefined}
                className="social-btn"
                aria-label="Instagram (Update link)"
              >
                <SocialIcon name="instagram" />
              </a>
              <a
                href={socialLinks.facebook || '#contact'}
                target={socialLinks.facebook ? '_blank' : undefined}
                rel={socialLinks.facebook ? 'noopener noreferrer' : undefined}
                className="social-btn"
                aria-label="Facebook (Update link)"
              >
                <SocialIcon name="facebook" />
              </a>
              <a
                href={socialLinks.youtube || '#contact'}
                target={socialLinks.youtube ? '_blank' : undefined}
                rel={socialLinks.youtube ? 'noopener noreferrer' : undefined}
                className="social-btn"
                aria-label="YouTube (Update link)"
              >
                <SocialIcon name="youtube" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="footer-title">Quick Links</h3>
            <ul className="footer-links">
              <li><a href="#courses">Courses We Help With</a></li>
              <li><a href="#zones">College Zones</a></li>
              <li><a href="#why-us">Why Choose Us</a></li>
              <li><a href="#how-it-works">Admission Process</a></li>
              <li><a href="#construction">Construction Services</a></li>
            </ul>
          </div>

          <div>
            <h3 className="footer-title">College Zones</h3>
            <ul className="footer-links">
              <li><a href="#enquiry" onClick={() => onSelectZone('Coimbatore')}>Coimbatore Colleges</a></li>
              <li><a href="#enquiry" onClick={() => onSelectZone('Chennai')}>Chennai Colleges</a></li>
              <li><a href="#enquiry" onClick={() => onSelectZone('Salem')}>Salem Colleges</a></li>
              <li><a href="#enquiry" onClick={() => onSelectZone('Namakkal')}>Namakkal Colleges</a></li>
              <li><a href="#enquiry" onClick={() => onSelectZone('Erode')}>Erode &amp; Trichy</a></li>
            </ul>
          </div>

          <div>
            <h3 className="footer-title">Reach Us</h3>
            <ul className="footer-links">
              <li><a href={`tel:+91${SITE_CONFIG.primaryPhone}`}>Call: {SITE_CONFIG.primaryPhone}</a></li>
              <li><a href={`tel:+91${SITE_CONFIG.secondaryPhone}`}>Call: {SITE_CONFIG.secondaryPhone}</a></li>
              <li><a href="#enquiry">WhatsApp Enquiry Form</a></li>
              <li><a href="#contact">Complex 08, Mongilpadi Rd, Chinnasalem 606201</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>&copy; 2026 {SITE_CONFIG.brandFull}. All rights reserved.</span>
          <span>Near Sengunthar 1st Street, Chinnasalem 606201, Tamil Nadu</span>
        </div>
      </div>
    </footer>
  );
}
