import React from 'react';
import { SITE_CONFIG } from '../data/siteData';
import { CheckCircleIcon, PhoneIcon, WhatsAppIcon } from './Icons';

export default function Hero() {
  const waHeroUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    'Hello Sastha Educational Service, I would like free admission counselling.'
  )}`;

  return (
    <section id="top" className="hero">
      <div className="container hero-grid">
        <div className="hero-content">
          <div className="hero-badge">
            <span className="hero-dot" aria-hidden="true" />
            Chinnasalem&apos;s Trusted Admission &amp; Construction Hub
          </div>
          <h1 className="hero-title">
            Free Counselling &amp; <span>Admission Guidance</span>
          </h1>
          <p className="hero-text">
            Personalised, zero-fee college admission support from Chinnasalem for Engineering, B.E/B.Tech, Law, Allied Health Science, Pharmacy, Agri, UG &amp; PG across top Tamil Nadu colleges.
          </p>
          <div className="hero-ctas">
            <a href={`tel:+91${SITE_CONFIG.primaryPhone}`} className="btn btn-primary">
              <PhoneIcon size={20} />
              Call Now: {SITE_CONFIG.primaryPhone}
            </a>
            <a href={waHeroUrl} target="_blank" rel="noopener noreferrer" className="btn btn-green">
              <WhatsAppIcon size={20} />
              WhatsApp Us
            </a>
          </div>
          <ul className="hero-highlights">
            <li>
              <CheckCircleIcon />
              100% Free Career &amp; Admission Counselling
            </li>
            <li>
              <CheckCircleIcon />
              6 Major College Zones Across Tamil Nadu
            </li>
            <li>
              <CheckCircleIcon />
              Local Office Support in Chinnasalem (Complex 08, Mongilpadi Rd)
            </li>
          </ul>
        </div>

        <div className="hero-media">
          <div className="hero-frame">
            {/* REPLACE_PHOTO: Replace hero-counselling-*.webp with your actual Chinnasalem office counselling photo if desired */}
            <img
              src="images/hero-counselling-800.webp"
              srcSet="images/hero-counselling-480.webp 480w, images/hero-counselling-800.webp 800w, images/hero-counselling-1200.webp 1200w"
              sizes="(max-width: 767px) 92vw, 45vw"
              width="1200"
              height="670"
              fetchPriority="high"
              decoding="async"
              alt="Student and parents receiving free college admission counselling from an advisor at Sastha Educational Service"
              className="hero-img"
            />
          </div>
          <div className="hero-floating-card">
            <div>
              <strong>Admissions Open</strong>
              <span>Walk in for 1-on-1 seat &amp; scholarship guidance</span>
            </div>
            <a href="#enquiry" className="btn btn-gold btn-sm">Enquire Free</a>
          </div>
        </div>
      </div>
    </section>
  );
}
