import React from 'react';
import { COLLEGE_ZONES } from '../data/siteData';
import { ArrowRightIcon } from './Icons';

export default function CollegeZones({ onSelectZone }) {
  return (
    <section id="zones" className="section section-cream">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow eyebrow-green">Tamil Nadu Network</span>
          <h2 className="section-title">College Zones We Cover</h2>
          <p className="section-subtitle">
            Choose a preferred city based on budget, hostel facilities, and career goals. Tap any zone to enquire for colleges there.
          </p>
        </div>

        <div className="grid-zones">
          {COLLEGE_ZONES.map((zone) => (
            <article key={zone.city} className="card zone-card">
              <div>
                <div className="zone-head">
                  <h3 className="card-title">{zone.city}</h3>
                  <span className="zone-badge">{zone.badge}</span>
                </div>
                <p className="card-desc">{zone.desc}</p>
              </div>
              <a
                href="#enquiry"
                className="zone-link"
                onClick={() => onSelectZone(zone.city)}
              >
                Enquire for {zone.city}
                <ArrowRightIcon />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
