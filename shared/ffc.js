/* FlyForCure shared lead-capture runtime.
 * - Lead submission (POST to your n8n / CRM webhook, with a localStorage fallback for demos)
 * - WhatsApp deep links pre-filled with page + UTM reference (spec §7.A.5)
 * - 6-step conversational chat intake (spec §3.B)
 * - Global search modal (spec §3.A)
 * - IST time-of-day status, accordion, cost engine, small render helpers
 */
(function () {
  'use strict';

  /* ---------- Configuration: edit these before going live ---------- */
  const CONFIG = Object.assign({
    brand: 'FlyForCure',
    whatsappNumber: '919000000000',          // TODO: replace with your WhatsApp Business number (country code, no +)
    email: 'care@flyforcure.com',            // TODO: replace
    leadEndpoint: '',                        // TODO: n8n / CRM webhook URL. Empty = store in localStorage only.
    design: document.documentElement.dataset.design || 'site'
  }, window.FFC_CONFIG || {});

  const D = window.FFC_DATA;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  const DIAL = { SD: '249', NG: '234', KE: '254', ET: '251', TZ: '255', ZW: '263', SO: '252', IQ: '964', YE: '967', UZ: '998', BD: '880', OM: '968' };

  /* ---------- Helpers ---------- */
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const usd = (n) => '$' + Math.round(n).toLocaleString('en-US');
  const range = (lo, hi) => usd(lo) + ' – ' + usd(hi);
  /* SVG flags from flagcdn (spec §6.4: never rely on emoji flags) */
  const flag = (code, alt) => code ? `<img class="flag" src="https://flagcdn.com/${String(code).toLowerCase()}.svg" alt="${esc(alt || code)}" loading="lazy" width="22" height="16">` : '';
  const country = (code) => D.countries.find((c) => c.code === code);
  const treatment = (id) => D.treatments.find((t) => t.id === id);
  const avatarColors = ['#F26522', '#0EA5A0', '#13315C', '#D9531E', '#0C918C', '#6366F1'];

  /* ---------- UTM capture ---------- */
  function getUtm() {
    let stored = {};
    try { stored = JSON.parse(sessionStorage.getItem('ffc_utm') || '{}'); } catch (e) { /* ignore */ }
    const p = new URLSearchParams(location.search);
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'gclid', 'fbclid'].forEach((k) => {
      if (p.get(k)) stored[k] = p.get(k);
    });
    try { sessionStorage.setItem('ffc_utm', JSON.stringify(stored)); } catch (e) { /* ignore */ }
    return stored;
  }
  const UTM = getUtm();

  function refTag(extra) {
    const parts = [CONFIG.design];
    if (extra) parts.push(extra);
    if (UTM.utm_campaign) parts.push(UTM.utm_campaign);
    return '[REF: ' + parts.join('-') + ']';
  }

  function waLink(message, ref) {
    const text = (message || 'Hello, I would like a free treatment opinion.') + '\n\n' + refTag(ref) + '\n' + location.href.split('?')[0];
    return 'https://wa.me/' + CONFIG.whatsappNumber + '?text=' + encodeURIComponent(text);
  }

  /* ---------- Lead submission ---------- */
  async function submitLead(lead, files) {
    const payload = Object.assign({}, lead, {
      design: CONFIG.design,
      page: location.href,
      referrer: document.referrer || null,
      utm: UTM,
      submittedAt: new Date().toISOString()
    });
    try {
      const all = JSON.parse(localStorage.getItem('ffc_leads') || '[]');
      all.push(Object.assign({}, payload, { files: (files || []).map((f) => f.name) }));
      localStorage.setItem('ffc_leads', JSON.stringify(all));
    } catch (e) { /* storage full or blocked */ }

    if (!CONFIG.leadEndpoint) return { ok: true, stored: 'local' };
    const fd = new FormData();
    fd.append('lead', JSON.stringify(payload));
    (files || []).forEach((f) => fd.append('reports', f, f.name));
    try {
      const res = await fetch(CONFIG.leadEndpoint, { method: 'POST', body: fd });
      return { ok: res.ok };
    } catch (e) {
      return { ok: false, error: e.message };
    }
  }

  function leadSummary(l) {
    const lines = ['Hello ' + CONFIG.brand + ', I would like a free treatment opinion.'];
    if (l.name) lines.push('Name: ' + [l.title, l.name].filter(Boolean).join(' '));
    if (l.country) lines.push('Country: ' + (country(l.country) ? country(l.country).name : l.country));
    if (l.patient) lines.push('Patient: ' + l.patient + (l.age ? ', age ' + l.age : ''));
    if (l.condition) lines.push('Condition / treatment: ' + l.condition);
    if (l.notes) lines.push('Notes: ' + l.notes);
    return lines.join('\n');
  }

  /* ---------- Shared icons ---------- */
  const ICON = {
    wa: '<svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.2-.3-.2-.6-.4zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"/></svg>',
    search: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    lock: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
    upload: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M12 16V4m0 0-4 4m4-4 4 4"/><path d="M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3"/></svg>',
    gLogo: '<svg width="20" height="20" viewBox="0 0 48 48" aria-label="Google"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3A12 12 0 1 1 24 12c3 0 5.8 1.1 7.9 3l5.7-5.7A20 20 0 1 0 44 24c0-1.2-.1-2.3-.4-3.5z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8A12 12 0 0 1 24 12c3 0 5.8 1.1 7.9 3l5.7-5.7A20 20 0 0 0 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2A12 12 0 0 1 12.7 28l-6.5 5A20 20 0 0 0 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3a12 12 0 0 1-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.2-.1-2.3-.4-3.5z"/></svg>'
  };
  const privacyNote = () => `<p class="privacy-note">${ICON.lock}<span>Your reports are shared only with the hospitals you approve, handled under India’s DPDP Act 2023. ${esc(CONFIG.brand)} is a non-clinical patient facilitator and does not provide medical advice.</span></p>`;

  /* ---------- IST status (spec §2.B.13) ---------- */
  function istStatus() {
    const now = new Date();
    const ist = new Date(now.getTime() + (now.getTimezoneOffset() + 330) * 60000);
    const h = ist.getHours();
    const time = ist.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
    const online = h >= 9 && h < 21;
    let msg;
    if (online) msg = 'Counsellors online now · ' + time + ' in India';
    else if (h >= 21 || h < 5) msg = 'It’s night in India (' + time + ') — a counsellor replies first thing in the morning';
    else msg = 'It’s early morning in India (' + time + ') — counsellors come online at 9 AM IST';
    return { online, time, msg };
  }

  /* ---------- Accordion ---------- */
  function initAccordions(root = document) {
    $$('.acc-q', root).forEach((q) => {
      if (q.dataset.bound) return;
      q.dataset.bound = '1';
      q.setAttribute('aria-expanded', q.parentElement.classList.contains('is-open'));
      q.addEventListener('click', () => {
        const item = q.parentElement;
        item.classList.toggle('is-open');
        q.setAttribute('aria-expanded', item.classList.contains('is-open'));
      });
    });
  }
  function renderFaqs(el, items, openCount = 2) {
    el.innerHTML = items.map((f, i) => `
      <div class="acc-item ${i < openCount ? 'is-open' : ''}">
        <button class="acc-q" type="button">${esc(f.q)}</button>
        <div class="acc-a">${esc(f.a)}</div>
      </div>`).join('');
    initAccordions(el);
    // FAQPage schema for SEO (spec §5 module 6)
    let s = document.getElementById('ffc-faq-schema');
    if (!s) { s = document.createElement('script'); s.id = 'ffc-faq-schema'; s.type = 'application/ld+json'; }
    s.textContent = JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) });
    document.head.appendChild(s);
  }

  /* ---------- Reviews ---------- */
  function reviewCard(r, i) {
    const c = country(r.country);
    return `<article class="g-card">
      <div class="g-card-head">
        <span class="g-avatar" style="background:${avatarColors[i % avatarColors.length]}">${esc(r.initials)}</span>
        <div><strong>${esc(r.name)} ${flag(r.country, c && c.name)}</strong><small>${esc(r.when)}</small></div>
        <span style="margin-left:auto">${ICON.gLogo}</span>
      </div>
      <div class="stars" aria-label="5 out of 5 stars">★★★★★</div>
      <p>${esc(r.text)}</p>
      <div class="g-tags">${r.tags.map((t) => `<span>${esc(t)}</span>`).join('')}</div>
    </article>`;
  }

  /* ---------- Cost engine (spec §4) ---------- */
  const HOTELS = [
    { id: 'economy', name: 'Economy Guest House', rate: 25 },
    { id: 'mid', name: 'Mid-Range Serviced Apartment', rate: 40 },
    { id: 'premium', name: 'Premium Hotel', rate: 90 }
  ];
  function estimate(o) {
    const t = treatment(o.treatment);
    const v = t.variants.find((x) => x.id === o.variant) || t.variants[0];
    const c = country(o.country) || D.countries[0];
    const travellers = Math.max(1, Math.min(4, +o.travellers || 2));
    const hotel = HOTELS.find((h) => h.id === o.hotel) || HOTELS[1];
    const days = v.pre + v.hosp + v.post;
    const hotelNights = Math.max(0, days - v.hosp);
    const flightMul = o.flightClass === 'business' ? 3 : 1;
    const preop = [1000, 1500];
    const visa = c.visaFee * travellers;
    const flights = [c.flight[0] * flightMul * travellers, c.flight[1] * flightMul * travellers];
    // During hospitalisation attendants still need a room; approximate with half-rate for those nights.
    const lodging = [hotel.rate * hotelNights + hotel.rate * 0.5 * v.hosp * (travellers > 1 ? 1 : 0), hotel.rate * 1.15 * hotelNights + hotel.rate * 0.6 * v.hosp * (travellers > 1 ? 1 : 0)];
    const living = [12 * days * travellers, 20 * days * travellers];
    const lo = v.lo + preop[0] + visa + flights[0] + lodging[0] + living[0];
    const hi = v.hi + preop[1] + visa + flights[1] + lodging[1] + living[1];
    return {
      t, v, c, travellers, hotel, days, hotelNights, preop, visa, flights, lodging, living, lo, hi,
      west: t.west, savingsPct: Math.round((1 - v.hi / t.west) * 100)
    };
  }
  function estimateText(e) {
    return [
      'My ' + CONFIG.brand + ' trip estimate:',
      'Treatment: ' + e.t.name + ' — ' + e.v.name,
      'From: ' + e.c.name + ' · Travellers: ' + e.travellers,
      'Stay: ~' + e.days + ' days (' + e.hotel.name + ')',
      'Treatment package: ' + range(e.v.lo, e.v.hi),
      'Pre-op workup: ' + range(e.preop[0], e.preop[1]),
      'Visa: ' + usd(e.visa) + ' · Flights: ' + range(e.flights[0], e.flights[1]),
      'Lodging: ' + range(e.lodging[0], e.lodging[1]) + ' · Living: ' + range(e.living[0], e.living[1]),
      'TOTAL (approx.): ' + range(e.lo, e.hi),
      'Please send me a personalised quote. I can share my reports.'
    ].join('\n');
  }

  /* ---------- Floating WhatsApp + chat pill ---------- */
  function mountFabs() {
    const wrap = document.createElement('div');
    wrap.className = 'ffc-fabs';
    wrap.innerHTML = `
      <a class="wa-fab" href="${waLink()}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp" data-wa>${ICON.wa}</a>
      <button class="chat-pill" type="button" data-open-chat><span class="avatar-dot">FC</span><span class="label">Chat with us</span></button>`;
    document.body.appendChild(wrap);
    return wrap;
  }

  /* ---------- 6-step chat intake ---------- */
  function mountChat() {
    const fabs = mountFabs();
    const el = document.createElement('aside');
    el.className = 'chat-drawer';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-label', 'Chat with a counsellor');
    el.innerHTML = `
      <div class="chat-head">
        <div class="chat-head-top"><strong>On-duty counsellors</strong><button class="chat-close" type="button" aria-label="Close">×</button></div>
        <div class="avatars">${['AK', 'FS', 'RM', 'NJ', 'SP'].map((a, i) => `<span style="background:${avatarColors[i]}">${a}</span>`).join('')}</div>
        <div class="chat-progress"><i></i></div>
        <div class="chat-progress-label">0 of 6</div>
      </div>
      <form class="chat-body" novalidate></form>
      <div class="chat-foot"><button type="button" class="btn btn--ghost" data-back>Back</button><button type="button" class="btn btn--primary" data-next>Continue</button></div>`;
    document.body.appendChild(el);

    const form = $('.chat-body', el);
    const lead = { source: 'chat-intake' };
    let files = [];
    let step = 0;
    const countryOpts = D.countries.map((c) => `<option value="${c.code}">${esc(c.name)}</option>`).join('') + '<option value="OTHER">Other</option>';
    const quick = ['Blood Cancer', 'Bone Marrow Transplant', 'Breast Cancer', 'Liver Transplant', 'Kidney Transplant', 'Heart Surgery', 'Knee / Hip', 'Spine', 'IVF', 'Other'];

    const steps = [
      () => `<div class="chat-bubble">Please tell us a little about yourself to start chatting.</div>
        <div class="madlib">Hello, I am
          <select class="select" name="title" aria-label="Title"><option>Mr.</option><option>Ms.</option><option>Mrs.</option><option>Dr.</option></select>
          <input class="input" name="name" placeholder="your full name" aria-label="Full name" size="14" required>
          from <select class="select" name="country" aria-label="Country" required><option value="">your country ▾</option>${countryOpts}</select>
        </div>`,
      () => `<div class="chat-bubble">Thanks ${esc(lead.name || '')}. What is your WhatsApp number? A counsellor will message you there.</div>
        <div class="phone-row">
          <input class="input" name="dial" value="+${DIAL[lead.country] || ''}" aria-label="Country code" required>
          <input class="input" name="phone" type="tel" inputmode="tel" placeholder="WhatsApp number" aria-label="WhatsApp number" required>
        </div>
        <div class="field" style="margin-top:12px"><label for="chat-email">Email (optional)</label><input id="chat-email" class="input" name="email" type="email" placeholder="you@example.com"></div>`,
      () => `<div class="chat-bubble">Who is the patient?</div>
        <div class="chip-grid" data-chips="patient">${['Myself', 'Parent', 'Child', 'Spouse', 'Sibling', 'Other'].map((p) => `<button type="button" class="pill" data-v="${p}">${p}</button>`).join('')}</div>
        <div class="field" style="margin-top:14px"><label for="chat-age">Patient age</label><input id="chat-age" class="input" name="age" type="number" min="0" max="110" placeholder="e.g. 54"></div>`,
      () => `<div class="chat-bubble">What condition or treatment do you need help with?</div>
        <div class="chip-grid" data-chips="condition">${quick.map((p) => `<button type="button" class="pill" data-v="${p}">${p}</button>`).join('')}</div>
        <div class="field" style="margin-top:14px"><label for="chat-notes">Diagnosis or doctor’s advice (optional)</label><textarea id="chat-notes" class="textarea" name="notes" placeholder="e.g. AML diagnosed in March, doctor advised BMT"></textarea></div>`,
      () => `<div class="chat-bubble">Upload recent reports (biopsy, scans, blood tests). Photos from your phone are fine. You can also skip and send them on WhatsApp.</div>
        <label class="upload">${ICON.upload}<span data-file-label>Choose files (PDF, JPG, PNG)</span><input type="file" name="reports" multiple accept=".pdf,image/*"></label>
        ${privacyNote()}`,
      () => `<div class="chat-bubble">Last step. How should we reach you, and in which language?</div>
        <div class="chip-grid" data-chips="contactVia">${['WhatsApp', 'Phone call', 'Email'].map((p) => `<button type="button" class="pill" data-v="${p}">${p}</button>`).join('')}</div>
        <div class="field" style="margin-top:14px"><label for="chat-lang">Preferred language</label><select id="chat-lang" class="select" name="lang"><option>English</option><option>العربية Arabic</option><option>Français</option><option>Русский</option><option>Português</option><option>Swahili</option><option>Somali</option></select></div>
        <label style="display:flex;gap:8px;font-size:.82rem;align-items:flex-start"><input type="checkbox" name="consent" required style="margin-top:4px"> I agree to share my details and reports with ${esc(CONFIG.brand)} and partner hospitals to receive a treatment opinion.</label>`
    ];

    function setProgress(n) {
      $('.chat-progress i', el).style.width = (n / 6 * 100) + '%';
      $('.chat-progress-label', el).textContent = n + ' of 6';
    }

    function render() {
      form.innerHTML = steps[step]();
      setProgress(step);
      $('[data-back]', el).style.visibility = step === 0 ? 'hidden' : 'visible';
      $('[data-next]', el).textContent = step === 5 ? 'Get my free opinion' : (step === 4 ? 'Continue (or skip)' : 'Continue');
      // restore values
      $$('input, select, textarea', form).forEach((i) => {
        if (i.type === 'file' || i.type === 'checkbox') return;
        if (lead[i.name] != null && i.name !== 'dial') i.value = lead[i.name];
      });
      $$('[data-chips]', form).forEach((g) => {
        const key = g.dataset.chips;
        $$('.pill', g).forEach((p) => {
          if (lead[key] === p.dataset.v) p.classList.add('is-active');
          p.addEventListener('click', () => { $$('.pill', g).forEach((x) => x.classList.remove('is-active')); p.classList.add('is-active'); lead[key] = p.dataset.v; });
        });
      });
      const f = $('input[type=file]', form);
      if (f) f.addEventListener('change', () => { files = Array.from(f.files); $('[data-file-label]', form).textContent = files.length ? files.length + ' file(s) selected' : 'Choose files'; });
      const first = $('input:not([type=hidden]), select', form);
      if (first) setTimeout(() => first.focus(), 50);
    }

    function collect() {
      let ok = true;
      $$('input, select, textarea', form).forEach((i) => {
        if (i.type === 'file') return;
        if (i.type === 'checkbox') lead[i.name] = i.checked; else lead[i.name] = i.value.trim();
        const bad = i.required && (i.type === 'checkbox' ? !i.checked : !i.value.trim());
        i.classList.toggle('is-invalid', bad);
        if (bad) ok = false;
      });
      if (step === 1 && lead.phone && lead.phone.replace(/\D/g, '').length < 6) { $('[name=phone]', form).classList.add('is-invalid'); ok = false; }
      if (step === 3 && !lead.condition && !lead.notes) ok = false;
      if (step === 5 && !lead.contactVia) lead.contactVia = 'WhatsApp';
      return ok;
    }

    async function finish() {
      const btn = $('[data-next]', el);
      btn.disabled = true; btn.textContent = 'Sending…';
      lead.whatsapp = (lead.dial || '') + ' ' + (lead.phone || '');
      await submitLead(lead, files);
      setProgress(6);
      const s = istStatus();
      form.innerHTML = `<div class="form-success"><div class="tick">✓</div>
        <h3>Thank you, ${esc(lead.name)}</h3>
        <p>${esc(s.online ? 'A counsellor will message you on WhatsApp within minutes.' : s.msg + '.')}</p>
        <a class="btn btn--wa btn--block" target="_blank" rel="noopener" href="${waLink(leadSummary(lead), 'chat')}">${ICON.wa} Continue on WhatsApp now</a></div>`;
      $('.chat-foot', el).style.display = 'none';
    }

    $('[data-next]', el).addEventListener('click', () => {
      if (!collect()) return;
      if (step < 5) { step++; render(); } else finish();
    });
    $('[data-back]', el).addEventListener('click', () => { collect(); if (step > 0) { step--; render(); } });
    form.addEventListener('submit', (e) => { e.preventDefault(); $('[data-next]', el).click(); });

    function open(prefill) {
      if (prefill) Object.assign(lead, prefill);
      el.classList.add('is-open');
      fabs.classList.add('is-hidden');
      render();
    }
    function close() { el.classList.remove('is-open'); fabs.classList.remove('is-hidden'); }
    $('.chat-close', el).addEventListener('click', close);
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    document.addEventListener('click', (e) => {
      const t = e.target.closest('[data-open-chat]');
      if (t) { e.preventDefault(); open(t.dataset.condition ? { condition: t.dataset.condition } : null); }
    });
    return { open, close };
  }

  /* ---------- Global search modal ---------- */
  function mountSearch() {
    const index = [
      ...D.specialties.map((s) => ({ type: 'Specialties', label: s, sub: 'Specialty' })),
      ...D.treatments.map((t) => ({ type: 'Treatments', label: t.name, sub: range(t.lo, t.hi), condition: t.name })),
      ...D.hospitals.map((h) => ({ type: 'Hospitals', label: h.name, sub: h.city })),
      ...D.doctors.map((d) => ({ type: 'Doctors', label: d.name, sub: d.title + ' · ' + d.city })),
      ...D.articles.map((a) => ({ type: 'Articles', label: a.title, sub: a.tag }))
    ];
    const fab = document.createElement('button');
    fab.className = 'gs-fab'; fab.type = 'button'; fab.setAttribute('aria-label', 'Search treatments, hospitals and doctors');
    fab.innerHTML = ICON.search;
    document.body.appendChild(fab);
    const bd = document.createElement('div');
    bd.className = 'gs-backdrop';
    bd.innerHTML = `<div class="gs-modal" role="dialog" aria-label="Search">
      <div class="gs-input-row">${ICON.search}<input type="search" placeholder="Search treatments, hospitals, doctors…" aria-label="Search"></div>
      <div class="gs-filters">${['All', 'Specialties', 'Treatments', 'Hospitals', 'Doctors', 'Articles'].map((f, i) => `<button type="button" class="pill ${i === 0 ? 'is-active' : ''}" data-f="${f}">${f}</button>`).join('')}</div>
      <div class="gs-results" role="listbox"></div>
      <div class="gs-keys"><span><kbd>↑</kbd><kbd>↓</kbd> navigate</span><span><kbd>↵</kbd> ask a counsellor</span><span><kbd>ESC</kbd> close</span></div></div>`;
    document.body.appendChild(bd);
    const input = $('input', bd), out = $('.gs-results', bd);
    let filter = 'All', active = 0, results = [];
    function draw() {
      const q = input.value.trim().toLowerCase();
      results = index.filter((r) => (filter === 'All' || r.type === filter) && (!q || r.label.toLowerCase().includes(q) || r.sub.toLowerCase().includes(q))).slice(0, 30);
      active = Math.min(active, Math.max(0, results.length - 1));
      out.innerHTML = results.length ? results.map((r, i) => `<div class="gs-result ${i === active ? 'is-active' : ''}" role="option" data-i="${i}"><span>${esc(r.label)}<br><small>${esc(r.sub)}</small></span><small>${esc(r.type)}</small></div>`).join('')
        : `<div style="padding:20px;text-align:center;color:var(--gray-500)">No match. <a href="#" data-open-chat style="color:var(--ginger);font-weight:600">Ask a counsellor →</a></div>`;
    }
    function pick(r) { close(); if (window.FFC.chat) window.FFC.chat.open({ condition: r.condition || r.label }); }
    function open() { bd.classList.add('is-open'); input.value = ''; active = 0; draw(); setTimeout(() => input.focus(), 30); }
    function close() { bd.classList.remove('is-open'); }
    fab.addEventListener('click', open);
    document.addEventListener('click', (e) => { if (e.target.closest('[data-open-search]')) { e.preventDefault(); open(); } });
    bd.addEventListener('click', (e) => {
      if (e.target === bd) close();
      const f = e.target.closest('[data-f]');
      if (f) { filter = f.dataset.f; $$('[data-f]', bd).forEach((x) => x.classList.toggle('is-active', x === f)); draw(); }
      const r = e.target.closest('.gs-result');
      if (r) pick(results[+r.dataset.i]);
    });
    input.addEventListener('input', () => { active = 0; draw(); });
    input.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') { active = Math.min(active + 1, results.length - 1); draw(); e.preventDefault(); }
      if (e.key === 'ArrowUp') { active = Math.max(active - 1, 0); draw(); e.preventDefault(); }
      if (e.key === 'Enter' && results[active]) pick(results[active]);
      if (e.key === 'Escape') close();
    });
    return { open, close };
  }

  /* ---------- Simple inline lead form binding ----------
   * Any <form data-lead-form="source-name"> gets validated and submitted.
   * Fields are read by name. File inputs are uploaded when an endpoint is set. */
  function bindLeadForms(root = document) {
    $$('form[data-lead-form]', root).forEach((form) => {
      const fi = $('input[type=file]', form);
      if (fi) fi.addEventListener('change', () => { const l = $('[data-file-label]', form); if (l) l.textContent = fi.files.length ? fi.files.length + ' file(s) selected' : 'Upload reports (optional)'; });
      const dialSel = $('[name=country]', form), dial = $('[name=dial]', form);
      if (dialSel && dial) dialSel.addEventListener('change', () => { if (DIAL[dialSel.value]) dial.value = '+' + DIAL[dialSel.value]; });
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        let ok = true;
        const lead = { source: form.dataset.leadForm };
        $$('input, select, textarea', form).forEach((i) => {
          if (i.type === 'file') return;
          lead[i.name] = i.type === 'checkbox' ? i.checked : i.value.trim();
          const bad = i.required && (i.type === 'checkbox' ? !i.checked : !i.value.trim());
          i.classList.toggle('is-invalid', bad);
          if (bad) ok = false;
        });
        if (!ok) { const b = $('.is-invalid', form); if (b) b.focus(); return; }
        if (form.dataset.extra) Object.assign(lead, JSON.parse(form.dataset.extra));
        lead.whatsapp = (lead.dial || '') + ' ' + (lead.phone || '');
        const btn = $('[type=submit]', form);
        if (btn) { btn.disabled = true; btn.textContent = 'Sending…'; }
        await submitLead(lead, fi ? Array.from(fi.files) : []);
        const s = istStatus();
        form.innerHTML = `<div class="form-success"><div class="tick">✓</div>
          <h3>Request received${lead.name ? ', ' + esc(lead.name.split(' ')[0]) : ''}</h3>
          <p>${esc(s.online ? 'A counsellor will contact you on WhatsApp shortly. Specialist opinions usually arrive within 48 hours.' : s.msg + '.')}</p>
          <a class="btn btn--wa btn--block" target="_blank" rel="noopener" href="${waLink(leadSummary(lead), form.dataset.leadForm)}">${ICON.wa} Send reports on WhatsApp now</a></div>`;
      });
    });
  }

  function countryOptions(selected) {
    return '<option value="">Select country</option>' + D.countries.map((c) => `<option value="${c.code}" ${c.code === selected ? 'selected' : ''}>${esc(c.name)}</option>`).join('') + '<option value="OTHER">Other</option>';
  }

  function revealOnScroll() {
    if (!('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { threshold: 0.05 });
    $$('.reveal').forEach((n) => io.observe(n));
  }

  function refreshWaLinks() {
    $$('[data-wa]').forEach((a) => { a.href = waLink(a.dataset.waMsg, a.dataset.waRef); a.target = '_blank'; a.rel = 'noopener'; });
  }

  window.FFC = {
    CONFIG, D, $, $$, esc, usd, range, flag, country, treatment, ICON, HOTELS, DIAL,
    waLink, submitLead, leadSummary, istStatus, estimate, estimateText,
    renderFaqs, reviewCard, privacyNote, countryOptions, bindLeadForms, initAccordions, refreshWaLinks,
    init(opts = {}) {
      if (opts.chat !== false) this.chat = mountChat();
      if (opts.search !== false) this.search = mountSearch();
      bindLeadForms();
      refreshWaLinks();
      revealOnScroll();
      $$('[data-ist]').forEach((n) => { n.textContent = istStatus().msg; });
      $$('[data-ist-dot]').forEach((n) => { n.style.background = istStatus().online ? 'var(--wa-green)' : 'var(--accent)'; });
    }
  };
})();
