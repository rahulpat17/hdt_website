/* HDT v2: typewriter hero, sequenced reveal, roles. No dependencies. */
(() => {
  'use strict';
  const doc = document;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const LINES = ['The people behind the AI.', "Talent for what's next.", 'Technical talent for AI-era teams.'];

  const target = doc.querySelector('[data-type]');
  const caret = doc.querySelector('.caret');
  const sizer = doc.querySelector('[data-sizer]');
  const shows = [...doc.querySelectorAll('.lede, .sides, .block__body, .colophon p')];
  const labels = [...doc.querySelectorAll('[data-label]')];
  const live = doc.querySelector('.tw__live');

  // Reserve space for the longest line so the page never shifts while typing.
  if (sizer) sizer.textContent = LINES.reduce((a, b) => (b.length > a.length ? b : a));

  const showAll = () => {
    shows.forEach(el => el.classList.add('is-shown'));
    labels.forEach(el => el.classList.add('is-on'));
    live && live.classList.add('is-on');
  };

  // Per-character delay: 35-60ms with jitter, longer pause on punctuation.
  const delayFor = ch => {
    const base = 35 + Math.random() * 25;
    if (/[.,!?]/.test(ch)) return base + 260;
    if (ch === ' ') return base + 10;
    return base;
  };

  const type = async (el, text, speed = 1) => {
    for (let i = 1; i <= text.length; i++) {
      el.textContent = text.slice(0, i);
      await sleep(delayFor(text[i - 1]) * speed);
    }
  };
  const erase = async el => {
    while (el.textContent.length) {
      el.textContent = el.textContent.slice(0, -1);
      await sleep(18 + Math.random() * 12);
    }
  };

  const revealBlocks = async () => {
    // Lede and the two expanders first, then each block: label types, body fades in.
    const [lede, sides] = shows;
    lede && lede.classList.add('is-shown');
    await sleep(260);
    sides && sides.classList.add('is-shown');
    await sleep(320);
    const bodies = shows.slice(2);
    for (let i = 0; i < labels.length; i++) {
      const label = labels[i], text = label.textContent;
      label.textContent = '';
      label.classList.add('is-on');
      await type(label, text, 0.55);
      await sleep(80);
      bodies[i] && bodies[i].classList.add('is-shown');
      await sleep(240);
    }
    bodies.slice(labels.length).forEach(el => el.classList.add('is-shown'));
  };

  const cycle = async () => {
    // One pass through the alternates, then settle on the primary line.
    for (const line of [...LINES.slice(1), LINES[0]]) {
      await sleep(3200);
      caret.classList.add('is-typing');
      await erase(target);
      await sleep(240);
      await type(target, line);
      caret.classList.remove('is-typing');
    }
  };

  const run = async () => {
    target.textContent = '';
    live.classList.add('is-on');
    caret.classList.add('is-typing');
    await sleep(420);
    await type(target, LINES[0]);
    caret.classList.remove('is-typing');
    await revealBlocks();
    cycle();
  };

  if (!target || !caret || reduce) showAll();
  else run().catch(showAll);

  // Opening one expander closes the other, so the page stays short.
  const sides = [...doc.querySelectorAll('details.side')];
  sides.forEach(d => d.addEventListener('toggle', () => {
    if (d.open) sides.forEach(o => { if (o !== d) o.open = false; });
  }));

  /* Open roles from shared/roles.json (empty array ships by default) */
  const rolesEl = doc.querySelector('[data-roles]');
  if (rolesEl) {
    const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    fetch('../shared/roles.json', { cache: 'no-store' })
      .then(r => (r.ok ? r.json() : []))
      .then(roles => {
        if (!Array.isArray(roles) || !roles.length) return;
        rolesEl.innerHTML = `<ul class="role-list">${roles.map(r =>
          `<li><a href="${esc(r.link || 'mailto:info@hiredigitalent.com')}">${esc(r.title)}</a><span class="mono">${esc(r.area)} · ${esc(r.location)} · ${esc(r.type)}</span></li>`
        ).join('')}</ul>`;
      })
      .catch(() => { /* keep the empty state */ });
  }
})();
