import React from 'react';
import { WHY_CHOOSE_US } from '../data/siteData';
import { FeatureIcon } from './Icons';

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="section section-maroon">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow eyebrow-light">Why Families Trust Us</span>
          <h2 className="section-title">Why Choose Sastha Educational Service</h2>
          <p className="section-subtitle">
            Honest, transparent advice for students and parents in Chinnasalem, Kallakurichi district and surrounding towns.
          </p>
        </div>

        <div className="grid-why">
          {WHY_CHOOSE_US.map((item) => (
            <article key={item.title} className="card why-card">
              <div className="icon-box" aria-hidden="true">
                <FeatureIcon name={item.icon} />
              </div>
              <h3 className="card-title">{item.title}</h3>
              <p className="card-desc">{item.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
