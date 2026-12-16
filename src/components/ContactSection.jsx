import React, { useEffect, useRef, useState } from 'react';
import { SITE_CONFIG } from '../data/siteData';
import { FeatureIcon, PhoneIcon } from './Icons';

export default function ContactSection() {
  const [mapLoaded, setMapLoaded] = useState(false);
  const mapRef = useRef(null);

  useEffect(() => {
    const node = mapRef.current;
    if (!node || mapLoaded || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setMapLoaded(true);
            observer.disconnect();
          }
        });
      },
      { rootMargin: '200px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [mapLoaded]);

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">Visit Our Office</span>
          <h2 className="section-title">Contact &amp; Location in Chinnasalem</h2>
          <p className="section-subtitle">
            Walk in with your family for free face-to-face admission counselling or construction planning.
          </p>
        </div>

        <div className="contact-grid">
          <div className="card contact-card">
            <div className="contact-item">
              <div className="icon-box" aria-hidden="true">
                <FeatureIcon name="pin" />
              </div>
              <div>
                <h3 className="card-title">Office Address</h3>
                <p className="card-desc">
                  {SITE_CONFIG.addressLines[0]}
                  <br />
                  {SITE_CONFIG.addressLines[1]}
                  <br />
                  <strong>Landmark:</strong> {SITE_CONFIG.landmark}
                </p>
              </div>
            </div>

            <div className="contact-item">
              <div className="icon-box icon-box-green" aria-hidden="true">
                <PhoneIcon size={24} />
              </div>
              <div>
                <h3 className="card-title">Tap to Call</h3>
                <div className="contact-phones">
                  <a href={`tel:+91${SITE_CONFIG.primaryPhone}`} className="phone-chip">
                    {SITE_CONFIG.primaryPhone}
                  </a>
                  <a href={`tel:+91${SITE_CONFIG.secondaryPhone}`} className="phone-chip">
                    {SITE_CONFIG.secondaryPhone}
                  </a>
                </div>
              </div>
            </div>

            <div className="contact-item">
              <div className="icon-box icon-box-gold" aria-hidden="true">
                <FeatureIcon name="clock" />
              </div>
              <div>
                <h3 className="card-title">Working Hours</h3>
                <p className="card-desc">
                  {SITE_CONFIG.workingHours[0]}
                  <br />
                  {SITE_CONFIG.workingHours[1]}
                </p>
              </div>
            </div>
          </div>

          <div ref={mapRef} id="map-container" className="map-box">
            {mapLoaded ? (
              <iframe
                src={SITE_CONFIG.mapEmbedUrl}
                title="Sastha Educational Service & Construction Location Map - Chinnasalem"
                className="map-iframe"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            ) : (
              <div className="map-placeholder">
                <h3 className="card-title">Chinnasalem Office Map</h3>
                <p>Complex 08, Mongilpadi Road, near Sengunthar 1st Street, Chinnasalem 606201.</p>
                <button
                  id="load-map-btn"
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => setMapLoaded(true)}
                >
                  Load Interactive Map
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
