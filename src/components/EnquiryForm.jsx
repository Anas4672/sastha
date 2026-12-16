import React, { useRef, useState } from 'react';
import { CITY_OPTIONS, COURSE_OPTIONS, SITE_CONFIG } from '../data/siteData';
import { CheckIcon, WhatsAppIcon } from './Icons';

function normalizeIndianPhone(raw) {
  let digits = raw.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    digits = digits.slice(2);
  } else if (digits.length === 11 && digits.startsWith('0')) {
    digits = digits.slice(1);
  }
  return /^[6-9]\d{9}$/.test(digits) ? digits : '';
}

function sanitizeSingleLine(val) {
  return val.replace(/[\r\n\t]+/g, ' ').trim();
}

export default function EnquiryForm({ selectedCity, onCityChange }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [course, setCourse] = useState('');
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [invalidField, setInvalidField] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: '', text: '', waUrl: '' });
  const lastSubmitRef = useRef(0);

  const nameRef = useRef(null);
  const phoneRef = useRef(null);
  const courseRef = useRef(null);

  function handleSubmit(event) {
    event.preventDefault();

    // Silent honeypot drop for automated bots
    if (honeypot.trim()) {
      return;
    }

    const now = Date.now();
    if (submitting || now - lastSubmitRef.current < 1500) {
      return;
    }

    const cleanName = sanitizeSingleLine(name);
    const validPhone = normalizeIndianPhone(phone);
    const cleanCourse = sanitizeSingleLine(course);
    const cleanCity = sanitizeSingleLine(selectedCity);
    const cleanMessage = message.replace(/\r/g, '').trim();

    if (cleanName.length < 2) {
      setInvalidField('name');
      setStatus({
        type: 'error',
        text: 'Please enter your name (at least 2 characters).',
        waUrl: ''
      });
      nameRef.current?.focus();
      return;
    }

    if (!validPhone) {
      setInvalidField('phone');
      setStatus({
        type: 'error',
        text: 'Please enter a valid 10-digit Indian mobile number.',
        waUrl: ''
      });
      phoneRef.current?.focus();
      return;
    }

    if (!cleanCourse) {
      setInvalidField('course');
      setStatus({
        type: 'error',
        text: 'Please select a course or construction service.',
        waUrl: ''
      });
      courseRef.current?.focus();
      return;
    }

    lastSubmitRef.current = now;
    setInvalidField('');
    setSubmitting(true);

    const lines = [
      'Hello Sastha Educational Service & Construction,',
      'I would like to enquire for admission/service details:',
      `*Name:* ${cleanName}`,
      `*Phone:* ${validPhone}`,
      `*Interested In:* ${cleanCourse}`,
      `*Preferred City:* ${cleanCity || 'Any / Open to suggestions'}`
    ];
    if (cleanMessage) {
      lines.push(`*Message:* ${cleanMessage}`);
    }

    const waUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
      lines.join('\n')
    )}`;

    let openedWin = null;
    try {
      openedWin = window.open(waUrl, '_blank', 'noopener,noreferrer');
    } catch {
      openedWin = null;
    }

    if (openedWin) {
      setStatus({
        type: 'success',
        text: 'WhatsApp opened with your prefilled enquiry. Tap Send inside WhatsApp to deliver your message.',
        waUrl
      });
    } else {
      setStatus({
        type: 'error',
        text: 'Your browser blocked opening WhatsApp automatically. Tap the button below to open WhatsApp and send your enquiry.',
        waUrl
      });
    }

    window.setTimeout(() => {
      setSubmitting(false);
    }, 800);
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
            <div className="hp-field" aria-hidden="true">
              <label htmlFor="enquiry-company">Company</label>
              <input
                type="text"
                id="enquiry-company"
                name="company"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />
            </div>

            <div className="form-grid">
              <div className="form-row-2">
                <div className="field">
                  <label htmlFor="enquiry-name">Student / Client Name *</label>
                  <input
                    ref={nameRef}
                    type="text"
                    id="enquiry-name"
                    name="name"
                    placeholder="Enter your full name"
                    autoComplete="name"
                    maxLength={80}
                    aria-invalid={invalidField === 'name'}
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (invalidField === 'name') setInvalidField('');
                    }}
                    required
                  />
                </div>
                <div className="field">
                  <label htmlFor="enquiry-phone">Phone / WhatsApp Number *</label>
                  <input
                    ref={phoneRef}
                    type="tel"
                    id="enquiry-phone"
                    name="phone"
                    placeholder="10-digit mobile number"
                    inputMode="numeric"
                    autoComplete="tel"
                    maxLength={15}
                    aria-invalid={invalidField === 'phone'}
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (invalidField === 'phone') setInvalidField('');
                    }}
                    required
                  />
                </div>
              </div>

              <div className="form-row-2">
                <div className="field">
                  <label htmlFor="enquiry-course">Course / Service Interested *</label>
                  <select
                    ref={courseRef}
                    id="enquiry-course"
                    name="course"
                    aria-invalid={invalidField === 'course'}
                    value={course}
                    onChange={(e) => {
                      setCourse(e.target.value);
                      if (invalidField === 'course') setInvalidField('');
                    }}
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

              <button type="submit" className="btn btn-green" disabled={submitting}>
                <WhatsAppIcon size={20} />
                {submitting ? 'Preparing WhatsApp...' : 'Send Enquiry via WhatsApp'}
              </button>
            </div>

            {status.type && (
              <div
                id="form-status"
                className={`form-status is-visible ${status.type === 'success' ? 'is-success' : 'is-error'}`}
                role="status"
                aria-live="polite"
              >
                <p className="form-status-text">{status.text}</p>
                {status.waUrl && (
                  <a
                    href={status.waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-green btn-sm form-status-link"
                  >
                    Open WhatsApp Now
                  </a>
                )}
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
