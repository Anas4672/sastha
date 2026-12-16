import React from 'react';
import { COURSES } from '../data/siteData';
import { FeatureIcon } from './Icons';

const TONE_CLASS = {
  maroon: 'icon-box',
  gold: 'icon-box icon-box-gold',
  green: 'icon-box icon-box-green'
};

export default function Courses() {
  return (
    <section id="courses" className="section">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">Academic Pathways</span>
          <h2 className="section-title">Courses We Help With</h2>
          <p className="section-subtitle">
            Clear guidance on eligibility, cut-off marks, fee structure, and accredited colleges for every stream after 12th or graduation.
          </p>
        </div>

        <div className="grid-courses">
          {COURSES.map((course) => (
            <article key={course.id} className="card">
              <div className={TONE_CLASS[course.tone] || 'icon-box'} aria-hidden="true">
                <FeatureIcon name={course.icon} />
              </div>
              <h3 className="card-title">{course.title}</h3>
              <p className="card-desc">{course.desc}</p>
              <span className="course-tag">{course.tag}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
