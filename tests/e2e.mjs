import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';

const CHROME_PATH =
  process.env.CHROME_PATH || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PREVIEW_PORT = 4179;
const CDP_PORT = 9239;
const BASE_URL = process.env.TEST_URL || `http://127.0.0.1:${PREVIEW_PORT}/`;

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function waitForHttp(url, retries = 30) {
  for (let i = 0; i < retries; i++) {
    try {
      const status = await new Promise((resolve, reject) => {
        http.get(url, (res) => {
          res.resume();
          resolve(res.statusCode);
        }).on('error', reject);
      });
      if (status && status < 500) return;
    } catch {}
    await sleep(300);
  }
  throw new Error(`Timed out waiting for ${url}`);
}

async function getCdpTargets() {
  return new Promise((resolve, reject) => {
    http.get(`http://127.0.0.1:${CDP_PORT}/json`, (res) => {
      let data = '';
      res.on('data', (c) => (data += c));
      res.on('end', () => resolve(JSON.parse(data)));
    }).on('error', reject);
  });
}

async function run() {
  let previewProc = null;
  if (!process.env.TEST_URL) {
    const viteBin = path.resolve('node_modules/vite/bin/vite.js');
    previewProc = spawn(process.execPath, [viteBin, 'preview', '--host', '127.0.0.1', '--port', String(PREVIEW_PORT), '--strictPort'], {
      stdio: 'ignore'
    });
    await waitForHttp(BASE_URL);
  }

  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'sastha-e2e-'));
  const chromeProc = spawn(
    CHROME_PATH,
    [
      '--headless=new',
      `--remote-debugging-port=${CDP_PORT}`,
      `--user-data-dir=${tmpDir}`,
      '--disable-gpu',
      '--no-first-run',
      'about:blank'
    ],
    { stdio: 'ignore' }
  );

  try {
    let targets = [];
    for (let i = 0; i < 30; i++) {
      try {
        targets = await getCdpTargets();
        if (targets.length) break;
      } catch {}
      await sleep(300);
    }
    const pageTarget = targets.find((t) => t.type === 'page');
    assert.ok(pageTarget, 'No Chrome page target found');

    const ws = new WebSocket(pageTarget.webSocketDebuggerUrl);
    await new Promise((res) => ws.addEventListener('open', res, { once: true }));

    let seq = 1;
    const pending = new Map();
    const consoleErrors = [];
    const pageExceptions = [];
    const failedAssets = [];

    ws.addEventListener('message', (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.id && pending.has(msg.id)) {
        const { resolve, reject } = pending.get(msg.id);
        pending.delete(msg.id);
        if (msg.error) reject(new Error(msg.error.message));
        else resolve(msg.result);
      } else if (msg.method === 'Runtime.consoleAPICalled' && msg.params.type === 'error') {
        consoleErrors.push(msg.params.args.map((a) => a.value || a.description || '').join(' '));
      } else if (msg.method === 'Runtime.exceptionThrown') {
        pageExceptions.push(msg.params.exceptionDetails.text);
      } else if (msg.method === 'Network.responseReceived' && msg.params.response.status >= 400) {
        failedAssets.push(`${msg.params.response.status} ${msg.params.response.url}`);
      } else if (msg.method === 'Fetch.requestPaused') {
        // Simulate blocked/failed external map request safely during Journey 7
        ws.send(
          JSON.stringify({
            id: seq++,
            method: 'Fetch.failRequest',
            params: { requestId: msg.params.requestId, errorReason: 'Failed' }
          })
        );
      }
    });

    const send = (method, params = {}) => {
      const id = seq++;
      ws.send(JSON.stringify({ id, method, params }));
      return new Promise((resolve, reject) => pending.set(id, { resolve, reject }));
    };

    const evalJS = async (expression) => {
      const res = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
      if (res.exceptionDetails) throw new Error(res.exceptionDetails.text);
      return res.result.value;
    };

    await send('Page.enable');
    await send('Runtime.enable');
    await send('Network.enable');

    // 1. Open homepage & check static endpoints (supports both http and https)
    for (const staticPath of ['robots.txt', 'sitemap.xml', 'favicon.ico', 'images/og-cover.webp']) {
      const u = new URL(staticPath, BASE_URL);
      const res = await fetch(u);
      assert.equal(res.status, 200, `Expected 200 for ${staticPath}, got ${res.status}`);
    }

    // 2. Navigate directly to #enquiry and verify scroll clearance below sticky header
    await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
    await send('Page.navigate', { url: `${BASE_URL}#enquiry` });
    await sleep(1200);

    const deepLink = await evalJS(`(() => {
      const headerBottom = document.querySelector('.site-header').getBoundingClientRect().bottom;
      const enquiryH2Top = document.querySelector('#enquiry h2').getBoundingClientRect().top;
      return { scrollY: window.scrollY, headerBottom, enquiryH2Top };
    })()`);
    assert.ok(deepLink.scrollY > 500, `Expected page to scroll to #enquiry on load, got scrollY=${deepLink.scrollY}`);
    assert.ok(deepLink.enquiryH2Top >= deepLink.headerBottom, `Enquiry heading (${deepLink.enquiryH2Top}) hidden behind header (${deepLink.headerBottom})`);

    // 3. Test Enquiry Form: invalid, whitespace, valid, popup-blocked fallback, honeypot, double-submit guard
    const formTests = await evalJS(`(async () => {
      const wait = (ms) => new Promise(r => setTimeout(r, ms));
      const setVal = (el, val) => {
        const setter = Object.getOwnPropertyDescriptor(el.constructor.prototype, 'value').set;
        setter.call(el, val);
        el.dispatchEvent(new Event('input', { bubbles: true }));
        el.dispatchEvent(new Event('change', { bubbles: true }));
      };

      const nameEl = document.getElementById('enquiry-name');
      const phoneEl = document.getElementById('enquiry-phone');
      const courseEl = document.getElementById('enquiry-course');
      const cityEl = document.getElementById('enquiry-city');
      const hpEl = document.getElementById('enquiry-company');
      const submitBtn = document.querySelector('#enquiry-form button[type="submit"]');

      // 3a. Whitespace-only name
      setVal(nameEl, '   ');
      submitBtn.click(); await wait(60);
      const errWhitespace = document.getElementById('form-status')?.textContent || '';
      const nameInvalid = nameEl.getAttribute('aria-invalid');

      // 3b. Invalid phone preserves name
      setVal(nameEl, 'Arun Kumar');
      setVal(phoneEl, '1234567890');
      submitBtn.click(); await wait(60);
      const errPhone = document.getElementById('form-status')?.textContent || '';
      const namePreserved = nameEl.value === 'Arun Kumar';

      // 3c. Missing course preserves name & phone
      setVal(phoneEl, '9876543210');
      submitBtn.click(); await wait(60);
      const errCourse = document.getElementById('form-status')?.textContent || '';
      const phonePreserved = phoneEl.value === '9876543210';

      // 3d. Honeypot blocks bot silently
      let openCount = 0;
      let openedUrl = '';
      const origOpen = window.open;
      window.open = (u) => { openCount++; openedUrl = u; return { closed: false }; };
      setVal(courseEl, 'Engineering (B.E / B.Tech)');
      setVal(cityEl, 'Salem');
      setVal(hpEl, 'spam-bot.example');
      submitBtn.click(); await wait(60);
      const botOpenCount = openCount;
      setVal(hpEl, '');

      // 3e. Popup blocked (window.open returns null) preserves data and shows fallback link
      window.open = () => { openCount++; return null; };
      submitBtn.click(); await wait(60);
      const blockedText = document.getElementById('form-status')?.textContent || '';
      const fallbackHref = document.querySelector('.form-status-link')?.href || '';
      await wait(1600); // wait past throttle window

      // 3f. Valid submission + rapid double-click prevention
      openCount = 0;
      window.open = (u) => { openCount++; openedUrl = u; return { closed: false }; };
      submitBtn.click();
      submitBtn.click();
      await wait(100);
      const doubleClickOpenCount = openCount;
      const successText = document.getElementById('form-status')?.textContent || '';
      window.open = origOpen;

      return {
        errWhitespace, nameInvalid, errPhone, namePreserved, errCourse, phonePreserved,
        botOpenCount, blockedText, fallbackHref, doubleClickOpenCount, successText, openedUrl
      };
    })()`);

    assert.equal(formTests.nameInvalid, 'true');
    assert.ok(formTests.errPhone.includes('valid 10-digit Indian mobile'));
    assert.equal(formTests.namePreserved, true);
    assert.ok(formTests.errCourse.includes('select a course'));
    assert.equal(formTests.phonePreserved, true);
    assert.equal(formTests.botOpenCount, 0, 'Honeypot submission should not call window.open');
    assert.ok(formTests.blockedText.includes('blocked'), 'Popup-blocked state should warn user');
    assert.ok(formTests.fallbackHref.startsWith('https://wa.me/916382027588?text='), 'Fallback WhatsApp link missing');
    assert.equal(formTests.doubleClickOpenCount, 1, 'Rapid double-click triggered duplicate submission');
    assert.ok(formTests.successText.includes('Tap Send inside WhatsApp'), 'Success state should state WhatsApp handoff accurately');
    assert.ok(formTests.openedUrl.includes('Salem'), 'Selected city should appear in WhatsApp payload');

    // 4. Test mobile menu (open + Escape) and FAQ accordion
    const uiNav = await evalJS(`(async () => {
      const wait = (ms) => new Promise(r => setTimeout(r, ms));
      window.scrollTo(0, 0); await wait(100);
      const menuBtn = document.getElementById('menu-toggle');
      const drawer = document.getElementById('mobile-drawer');
      menuBtn.click(); await wait(60);
      const opened = drawer.classList.contains('is-open');
      document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })); await wait(60);
      const escClosed = !drawer.classList.contains('is-open');

      const faq2 = document.getElementById('faq-2-btn');
      faq2.click(); await wait(60);
      const faq2Opened = faq2.getAttribute('aria-expanded') === 'true';
      return { opened, escClosed, faq2Opened };
    })()`);
    assert.deepEqual(uiNav, { opened: true, escClosed: true, faq2Opened: true });

    // 5. Simulate failed external Google Maps network request (Journey 7)
    await send('Fetch.enable', { patterns: [{ urlPattern: '*google.com/maps*' }] });
    await evalJS(`(() => {
      document.getElementById('contact').scrollIntoView();
      const btn = document.getElementById('load-map-btn');
      if (btn) btn.click();
    })()`);
    await sleep(600);
    await send('Fetch.disable');
    const stillResponsiveAfterMapFail = await evalJS(`Boolean(document.getElementById('enquiry-form') && document.querySelector('footer'))`);
    assert.equal(stillResponsiveAfterMapFail, true);

    // 6. Responsive matrix across all 9 viewports + touch targets + broken images/anchors
    const viewports = [
      { w: 320, h: 568, mobile: true },
      { w: 360, h: 800, mobile: true },
      { w: 390, h: 844, mobile: true },
      { w: 430, h: 932, mobile: true },
      { w: 667, h: 375, mobile: true },
      { w: 768, h: 1024, mobile: true },
      { w: 1024, h: 768, mobile: false },
      { w: 1366, h: 768, mobile: false },
      { w: 1920, h: 1080, mobile: false }
    ];

    for (const vp of viewports) {
      await send('Emulation.setDeviceMetricsOverride', { width: vp.w, height: vp.h, deviceScaleFactor: 1, mobile: vp.mobile });
      await sleep(150);
      const check = await evalJS(`(() => {
        const overflow = document.documentElement.scrollWidth > window.innerWidth;
        const smallTargets = [];
        for (const el of document.querySelectorAll('a, button, input, select, textarea')) {
          if (el.closest('[aria-hidden="true"]')) continue;
          const st = getComputedStyle(el);
          if (st.display === 'none' || st.visibility === 'hidden') continue;
          const r = el.getBoundingClientRect();
          if (r.width === 0 || r.height === 0) continue;
          if (r.height < 43.5) smallTargets.push({ text: (el.innerText || el.id).trim().slice(0, 30), h: Math.round(r.height) });
        }
        return { overflow, smallTargets };
      })()`);
      assert.equal(check.overflow, false, `Horizontal overflow at ${vp.w}x${vp.h}`);
      assert.deepEqual(check.smallTargets, [], `Small touch targets at ${vp.w}x${vp.h}: ${JSON.stringify(check.smallTargets)}`);
    }

    // 7. Scroll to trigger lazy images, wait for all images to settle, then verify images, anchors, SEO, accessibility
    const integrity = await evalJS(`(async () => {
      document.querySelector('#construction')?.scrollIntoView();
      await new Promise(r => setTimeout(r, 200));
      document.querySelector('footer')?.scrollIntoView();
      await new Promise(r => setTimeout(r, 200));
      window.scrollTo(0, 0);
      await Promise.all([...document.querySelectorAll('img')].map(img => {
        if (img.complete && img.naturalWidth > 0) return null;
        return new Promise(res => {
          img.addEventListener('load', res, { once: true });
          img.addEventListener('error', res, { once: true });
          setTimeout(res, 5000);
        });
      }));
      const brokenImgs = [...document.querySelectorAll('img')].filter(i => !i.complete || i.naturalWidth === 0).map(i => i.src);
      const brokenAnchors = [...document.querySelectorAll('a[href^="#"]')].filter(a => {
        const id = a.getAttribute('href').slice(1);
        return id && !document.getElementById(id);
      }).map(a => a.getAttribute('href'));
      const h1Count = document.querySelectorAll('h1').length;
      const unlabeled = [...document.querySelectorAll('input, select, textarea')].filter(el => !el.id || !document.querySelector('label[for="' + el.id + '"]')).map(el => el.id);
      const unsafeExt = [...document.querySelectorAll('a[target="_blank"]')].filter(a => !a.rel.includes('noopener') || !a.rel.includes('noreferrer')).map(a => a.href);
      return { brokenImgs, brokenAnchors, h1Count, unlabeled, unsafeExt };
    })()`);
    assert.deepEqual(integrity.brokenImgs, []);
    assert.deepEqual(integrity.brokenAnchors, []);
    assert.equal(integrity.h1Count, 1);
    assert.deepEqual(integrity.unlabeled, []);
    assert.deepEqual(integrity.unsafeExt, []);
    assert.deepEqual(consoleErrors, [], `Console errors: ${consoleErrors.join('; ')}`);
    assert.deepEqual(pageExceptions, [], `Uncaught exceptions: ${pageExceptions.join('; ')}`);
    assert.deepEqual(failedAssets, [], `Failed HTTP assets: ${failedAssets.join('; ')}`);

    console.log('ALL E2E, RESPONSIVE, FORM, SECURITY & RELIABILITY CHECKS PASSED');
    ws.close();
  } finally {
    chromeProc.kill();
    if (previewProc) previewProc.kill();
    try { fs.rmSync(tmpDir, { recursive: true, force: true }); } catch {}
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
