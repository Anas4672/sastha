import React from 'react';
import { CONSTRUCTION_SERVICES, SITE_CONFIG } from '../data/siteData';
import { FeatureIcon } from './Icons';

const TONE_CLASS = {
  maroon: 'icon-box',
  gold: 'icon-box icon-box-gold',
  green: 'icon-box icon-box-green'
};

export default function ConstructionSection() {
  return (
    <section id="construction" className="section">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow eyebrow-green">Secondary Division &bull; Civil &amp; Building Services</span>
          <h2 className="section-title">Sastha Construction Services</h2>
          <p className="section-subtitle">
            Alongside educational guidance, we undertake reliable residential building and civil works in and around Chinnasalem.
          </p>
        </div>

        <div className="construction-wrap">
          <div className="construction-photo-card">
            {/* REPLACE_PHOTO: Replace construction-*.webp with photos of your own completed building projects */}
            <img
              src="images/construction-800.webp"
              srcSet="images/construction-480.webp 480w, images/construction-800.webp 800w"
              sizes="(max-width: 767px) 92vw, 45vw"
              width="800"
              height="597"
              loading="lazy"
              decoding="async"
              alt="Modern residential building exterior — Sastha Construction Services placeholder"
              className="construction-img"
            />
            <div className="construction-caption">
              <span>Residential &amp; Civil Works &bull; Chinnasalem</span>
              <strong>Free Site Discussion</strong>
            </div>
          </div>

          <div>
            <div className="grid-construction-stack">
              {CONSTRUCTION_SERVICES.map((service) => (
                <article key={service.title} className="card">
                  <div className={TONE_CLASS[service.tone] || 'icon-box'} aria-hidden="true">
                    <FeatureIcon name={service.icon} />
                  </div>
                  <h3 className="card-title">{service.title}</h3>
                  <p className="card-desc">{service.desc}</p>
                </article>
              ))}
            </div>

            <div className="construction-note">
              <span>Looking for a residential plan or construction quote in Chinnasalem?</span>
              <div className="construction-note-links">
                <a href="#enquiry">Send a Construction Enquiry</a>
                <a href={`tel:+91${SITE_CONFIG.secondaryPhone}`}>
                  Call {SITE_CONFIG.secondaryPhone}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
