import React, { useState } from 'react';
import { FAQS } from '../data/siteData';
import { ChevronDownIcon } from './Icons';

export default function FaqAccordion() {
  const [openId, setOpenId] = useState(FAQS[0].id);

  function toggleItem(id) {
    setOpenId((prev) => (prev === id ? null : id));
  }

  return (
    <section id="faq" className="section">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">Common Questions</span>
          <h2 className="section-title">Frequently Asked Questions</h2>
          <p className="section-subtitle">
            Quick answers for students and parents planning college admissions or residential construction.
          </p>
        </div>

        <div className="faq-list">
          {FAQS.map((item) => {
            const isOpen = openId === item.id;
            const btnId = `${item.id}-btn`;
            const panelId = `${item.id}-panel`;
            return (
              <div key={item.id} className="faq-item">
                <button
                  id={btnId}
                  className="faq-trigger"
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleItem(item.id)}
                >
                  <span>{item.question}</span>
                  <ChevronDownIcon className="faq-chevron" />
                </button>
                <div
                  id={panelId}
                  className={`faq-panel${isOpen ? ' is-open' : ''}`}
                  role="region"
                  aria-labelledby={btnId}
                >
                  <div className="faq-panel-inner">
                    <p className="faq-answer">{item.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
