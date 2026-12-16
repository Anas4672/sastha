import React, { useState } from 'react';
import { CITY_OPTIONS, COURSE_OPTIONS, SITE_CONFIG } from '../data/siteData';
import { CheckIcon, WhatsAppIcon } from './Icons';

export default function EnquiryForm({ selectedCity, onCityChange }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [course, setCourse] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState({ type: '', text: '', waUrl: '' });

  function handleSubmit(event) {
    event.preventDefault();

    const cleanName = name.trim();
    const digits = phone.replace(/\D/g, '');
    const cleanCourse = course.trim();
    const cleanCity = selectedCity.trim();
    const cleanMessage = message.trim();

    if (!cleanName || digits.length < 10 || !cleanCourse) {
      setStatus({
        type: 'error',
        text: 'Please enter your name, a valid 10-digit phone number, and select a course or service.',
        waUrl: ''
      });
      return;
    }

    const lines = [
      'Hello Sastha Educational Service & Construction,',
      'I would like to enquire for admission/service details:',
      `*Name:* ${cleanName}`,
      `*Phone:* ${digits}`,
      `*Interested In:* ${cleanCourse}`,
      `*Preferred City:* ${cleanCity || 'Any / Open to suggestions'}`
    ];
    if (cleanMessage) {
      lines.push(`*Message:* ${cleanMessage}`);
    }

    const waUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
      lines.join('\n')
    )}`;

    setStatus({
      type: 'success',
      text: 'Opening WhatsApp with your enquiry details...',
      waUrl
    });

    window.open(waUrl, '_blank', 'noopener,noreferrer');
  }

  return (
    <section id="enquiry" className="section section-soft">
      <div className="container enquiry-grid">
        <div className="enquiry-info">
          <span className="eyebrow eyebrow-light">Free Counselling Enquiry</span>
          <h2>Get Your College List &amp; Fee Details on WhatsApp</h2>
          <p>
            Fill out this quick form and tap submit. Your details open directly in WhatsApp so our Chinnasalem counsellor can reply quickly with suitable colleges.
          </p>
          <ul className="enquiry-bullets">
            <li>
              <CheckIcon />
              <span>No spam calls — direct reply from our local office</span>
            </li>
            <li>
              <CheckIcon />
              <span>Compare college fees, hostel &amp; transport options</span>
            </li>
            <li>
              <CheckIcon />
              <span>Also accepts Residential Construction enquiries</span>
            </li>
          </ul>
        </div>

        <div className="form-card">
          <form id="enquiry-form" onSubmit={handleSubmit} noValidate>
            <div className="form-grid">
              <div className="form-row-2">
                <div className="field">
                  <label htmlFor="enquiry-name">Student / Client Name *</label>
                  <input
                    type="text"
                    id="enquiry-name"
                    name="name"
                    placeholder="Enter your full name"
                    autoComplete="name"
                    maxLength={80}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
                <div className="field">
                  <label htmlFor="enquiry-phone">Phone / WhatsApp Number *</label>
                  <input
                    type="tel"
                    id="enquiry-phone"
                    name="phone"
                    placeholder="10-digit mobile number"
                    inputMode="numeric"
                    autoComplete="tel"
                    maxLength={15}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="form-row-2">
                <div className="field">
                  <label htmlFor="enquiry-course">Course / Service Interested *</label>
                  <select
                    id="enquiry-course"
                    name="course"
                    value={course}
                    onChange={(e) => setCourse(e.target.value)}
                    required
                  >
                    <option value="">Select a course or service</option>
                    {COURSE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="field">
                  <label htmlFor="enquiry-city">Preferred College Zone / Location</label>
                  <select
                    id="enquiry-city"
                    name="city"
                    value={selectedCity}
                    onChange={(e) => onCityChange(e.target.value)}
                  >
                    <option value="">Any / Open to Suggestions</option>
                    {CITY_OPTIONS.map((city) => (
                      <option key={city} value={city}>
                        {city}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="field">
                <label htmlFor="enquiry-message">Message (Optional: 12th Marks / Cut-off / Plot Size)</label>
                <textarea
                  id="enquiry-message"
                  name="message"
                  placeholder="Share your preferred branch, marks, or construction requirement..."
                  maxLength={500}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                />
              </div>

              <button type="submit" className="btn btn-green">
                <WhatsAppIcon size={20} />
                Send Enquiry via WhatsApp
              </button>
            </div>

            {status.type && (
              <div
                id="form-status"
                className={`form-status is-visible ${status.type === 'success' ? 'is-success' : 'is-error'}`}
                role="status"
                aria-live="polite"
              >
                {status.text}{' '}
                {status.waUrl && (
                  <>
                    If it did not open,{' '}
                    <a href={status.waUrl} target="_blank" rel="noopener noreferrer">
                      tap here to send on WhatsApp
                    </a>
                    .
                  </>
                )}
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
