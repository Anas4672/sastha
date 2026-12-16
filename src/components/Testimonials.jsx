import React from 'react';
import { TESTIMONIALS } from '../data/siteData';
import { StarIcon } from './Icons';

export default function Testimonials() {
  return (
    <section id="testimonials" className="section section-cream">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">Student &amp; Parent Feedback</span>
          <h2 className="section-title">Words from Families We Guided</h2>
          <p className="section-subtitle">
            Sample parent and student experiences.
          </p>
        </div>

        <div className="grid-testimonials">
          {TESTIMONIALS.map((item) => (
            <article key={item.author} className="card testimonial-card">
              <div>
                <div className="stars" role="img" aria-label="5 out of 5 stars">
                  {[0, 1, 2, 3, 4].map((idx) => (
                    <StarIcon key={idx} />
                  ))}
                </div>
                <p className="quote-text">&ldquo;{item.quote}&rdquo;</p>
              </div>
              <div>
                <div className="quote-author">{item.author}</div>
                <div className="quote-meta">{item.meta}</div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
