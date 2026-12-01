/* ==========================================================================
   Sastha Educational Service & Construction - Vanilla JavaScript
   Features: Mobile Menu Drawer, FAQ Accordion, Zone-to-Form Selection,
             WhatsApp Enquiry Form Submission, Lazy Google Map Loader
   ========================================================================== */

(function () {
  'use strict';

  /* REPLACE_WHATSAPP_NUMBER: Confirm 10-digit WhatsApp number with 91 country code */
  var WHATSAPP_NUMBER = '916382027588';

  /* 1. Mobile Navigation Drawer */
  var menuBtn = document.getElementById('menu-toggle');
  var drawer = document.getElementById('mobile-drawer');

  if (menuBtn && drawer) {
    var setMenuState = function (open) {
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      menuBtn.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
      drawer.classList.toggle('is-open', open);
    };

    menuBtn.addEventListener('click', function () {
      var isOpen = menuBtn.getAttribute('aria-expanded') === 'true';
      setMenuState(!isOpen);
    });

    drawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setMenuState(false);
      });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
        setMenuState(false);
        menuBtn.focus();
      }
    });
  }

  /* 2. FAQ Accordion (Keyboard & Screen-Reader Friendly) */
  var faqButtons = document.querySelectorAll('.faq-trigger');
  faqButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var expanded = btn.getAttribute('aria-expanded') === 'true';
      var panelId = btn.getAttribute('aria-controls');
      var panel = panelId ? document.getElementById(panelId) : null;

      faqButtons.forEach(function (otherBtn) {
        if (otherBtn !== btn) {
          otherBtn.setAttribute('aria-expanded', 'false');
          var otherId = otherBtn.getAttribute('aria-controls');
          var otherPanel = otherId ? document.getElementById(otherId) : null;
          if (otherPanel) {
            otherPanel.classList.remove('is-open');
          }
        }
      });

      btn.setAttribute('aria-expanded', expanded ? 'false' : 'true');
      if (panel) {
        panel.classList.toggle('is-open', !expanded);
      }
    });
  });

  /* 3. Pre-fill City Preference when clicking a College Zone card */
  var citySelect = document.getElementById('enquiry-city');
  document.querySelectorAll('[data-zone]').forEach(function (link) {
    link.addEventListener('click', function () {
      if (citySelect) {
        citySelect.value = link.getAttribute('data-zone') || '';
      }
    });
  });

  /* 4. WhatsApp Enquiry Form Submission */
  var form = document.getElementById('enquiry-form');
  var statusBox = document.getElementById('form-status');

  if (form && statusBox) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var name = (document.getElementById('enquiry-name').value || '').trim();
      var phone = (document.getElementById('enquiry-phone').value || '').replace(/\D/g, '');
      var course = (document.getElementById('enquiry-course').value || '').trim();
      var city = (document.getElementById('enquiry-city').value || '').trim();
      var message = (document.getElementById('enquiry-message').value || '').trim();

      statusBox.className = 'form-status is-visible';

      if (!name || phone.length < 10 || !course) {
        statusBox.classList.add('is-error');
        statusBox.textContent = 'Please enter your name, a valid 10-digit phone number, and select a course or service.';
        return;
      }

      var lines = [
        'Hello Sastha Educational Service & Construction,',
        'I would like to enquire for admission/service details:',
        '*Name:* ' + name,
        '*Phone:* ' + phone,
        '*Interested In:* ' + course,
        '*Preferred City:* ' + (city || 'Any / Open to suggestions')
      ];
      if (message) {
        lines.push('*Message:* ' + message);
      }

      var waUrl = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(lines.join('\n'));
      statusBox.classList.add('is-success');
      statusBox.innerHTML = 'Opening WhatsApp with your enquiry details... If it did not open, <a href="' + waUrl + '" target="_blank" rel="noopener noreferrer">tap here to send on WhatsApp</a>.';

      window.open(waUrl, '_blank', 'noopener,noreferrer');
    });
  }

  /* 5. Lazy-load Google Maps Embed on Scroll or User Click */
  var mapBox = document.getElementById('map-container');
  var mapBtn = document.getElementById('load-map-btn');
  var mapLoaded = false;

  function loadMapIframe() {
    if (mapLoaded || !mapBox) return;
    var src = mapBox.getAttribute('data-map-src');
    if (!src) return;
    mapLoaded = true;

    var iframe = document.createElement('iframe');
    iframe.src = src;
    iframe.title = 'Sastha Educational Service & Construction Location Map - Chinnasalem';
    iframe.className = 'map-iframe';
    iframe.loading = 'lazy';
    iframe.referrerPolicy = 'no-referrer-when-downgrade';
    iframe.setAttribute('allowfullscreen', '');

    mapBox.innerHTML = '';
    mapBox.appendChild(iframe);
  }

  if (mapBtn) {
    mapBtn.addEventListener('click', loadMapIframe);
  }

  if (mapBox && 'IntersectionObserver' in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            loadMapIframe();
            observer.disconnect();
          }
        });
      },
      { rootMargin: '200px 0px' }
    );
    observer.observe(mapBox);
  }
})();
