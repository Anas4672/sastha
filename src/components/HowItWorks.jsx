import React from 'react';
import { PROCESS_STEPS } from '../data/siteData';

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="section section-soft">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">Simple 4-Step Process</span>
          <h2 className="section-title">How Admission Guidance Works</h2>
          <p className="section-subtitle">
            Four clear steps from your first phone call or office visit to confirming your college seat.
          </p>
        </div>

        <div className="grid-steps">
          {PROCESS_STEPS.map((step) => (
            <article key={step.num} className="card step-card">
              <span className="step-num">{step.num}</span>
              <h3 className="card-title">{step.title}</h3>
              <p className="card-desc">{step.desc}</p>
            </article>
          ))}
        </div>

        <div className="process-cta">
          <a href="#enquiry" className="btn btn-gold">Book Free Counselling Now</a>
        </div>
      </div>
    </section>
  );
}
