import React from 'react';
import { SITE_CONFIG } from '../data/siteData';
import { PhoneIcon, WhatsAppIcon } from './Icons';

export default function MobileFloatBar() {
  const waUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    'Hello Sastha Educational Service, I need admission counselling.'
  )}`;

  return (
    <div className="mobile-float-bar" aria-label="Quick contact actions">
      <a href={`tel:+91${SITE_CONFIG.primaryPhone}`} className="btn btn-primary">
        <PhoneIcon size={18} />
        Call Now
      </a>
      <a href={waUrl} target="_blank" rel="noopener noreferrer" className="btn btn-green">
        <WhatsAppIcon size={18} />
        WhatsApp
      </a>
    </div>
  );
}
