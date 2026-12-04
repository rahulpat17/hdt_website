/* HDT v1: hero network, scroll scenes, menu, roles. No dependencies. */
(() => {
  'use strict';
  const doc = document;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const cssScroll = CSS.supports && CSS.supports('animation-timeline: view()');
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

  /* ---------- Mobile menu ---------- */
  const toggle = doc.querySelector('.nav__toggle');
  const menu = doc.getElementById('menu');
  if (toggle && menu) {
    const items = () => [toggle, ...menu.querySelectorAll('a')];
    const setOpen = open => {
      toggle.setAttribute('aria-expanded', String(open));
      toggle.querySelector('.visually-hidden').textContent = open ? 'Close menu' : 'Menu';
      menu.hidden = !open;
      doc.body.classList.toggle('menu-open', open);
      if (open) menu.querySelector('a').focus();
    };
    toggle.addEventListener('click', () => setOpen(menu.hidden));
    menu.addEventListener('click', e => { if (e.target.closest('a')) setOpen(false); });
    doc.addEventListener('keydown', e => {
      if (menu.hidden) return;
      if (e.key === 'Escape') { setOpen(false); toggle.focus(); }
      if (e.key === 'Tab') {
        const list = items(), first = list[0], last = list[list.length - 1];
        if (e.shiftKey && doc.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && doc.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    matchMedia('(min-width: 900px)').addEventListener('change', e => { if (e.matches) setOpen(false); });
  }

  /* ---------- Hero network (node coordinates from the HDT brain mark) ---------- */
  const NODES = [
    [60, 112, 11, 'blue'], [72, 66, 7, 'ink'], [110, 36, 7, 'ink'], [160, 28, 11, 'blue'],
    [208, 44, 7, 'ink'], [238, 88, 7, 'ink'], [232, 136, 11, 'blue'], [196, 160, 7, 'ink'],
    [150, 150, 7, 'ink'], [104, 146, 11, 'sky'], [110, 96, 7, 'ink'], [152, 92, 11, 'blue'],
    [192, 102, 7, 'ink'], [150, 60, 7, 'ink'], [84, 140, 7, 'ink'], [206, 190, 7, 'blue']
  ];
  const LINKS = [
    [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8], [8, 9], [9, 14], [14, 0],
    [1, 10], [2, 13], [3, 13], [13, 11], [10, 11], [11, 12], [12, 5], [12, 7], [11, 8], [10, 9],
    [4, 12], [13, 4], [10, 0], [12, 6], [7, 15]
  ];
  // New connections that draw in as the page scrolls: the network growing.
  const NEW_LINKS = [[0, 11], [9, 11], [2, 10], [1, 13], [3, 11], [13, 5], [14, 8], [8, 6]];

  const svg = doc.querySelector('.net');
  const NS = 'http://www.w3.org/2000/svg';
  const make = (tag, attrs) => {
    const el = doc.createElementNS(NS, tag);
    for (const k in attrs) el.setAttribute(k, attrs[k]);
    return el;
  };
  // A link is a horizontal line from its start node, rotated into place,
  // so drawing in is a pure scaleX transform.
  const linkEl = ([a, b], cls) => {
    const [x1, y1] = NODES[a], [x2, y2] = NODES[b];
    const len = Math.hypot(x2 - x1, y2 - y1);
    const ang = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI;
    const line = make('line', { x1: 0, y1: 0, x2: len, y2: 0, class: cls });
    const base = `translate(${x1} ${y1}) rotate(${ang.toFixed(2)})`;
    line.dataset.base = base;
    const set = s => line.setAttribute('transform', `${base} scale(${s.toFixed(3)} 1)`);
    set(1);
    return { line, set };
  };

  let newLinks = [];
  let heroVisible = true;
  if (svg) {
    const gLinks = make('g', {}), gNew = make('g', {}), gNodes = make('g', {});
    const base = LINKS.map(l => linkEl(l, 'link'));
    base.forEach(l => gLinks.appendChild(l.line));
    newLinks = NEW_LINKS.map(l => linkEl(l, 'link link--new'));
    newLinks.forEach(l => gNew.appendChild(l.line));
    NODES.forEach(([cx, cy, r, tone], i) => {
      const d = `${(i * 0.37) % 4.2}s`;
      if (tone === 'blue') {
        const halo = make('circle', { cx, cy, r, class: 'halo' });
        halo.style.setProperty('--d', d);
        gNodes.appendChild(halo);
      }
      const c = make('circle', { cx, cy, r, class: `node node--${tone}` });
      c.style.setProperty('--d', d);
      gNodes.appendChild(c);
    });
    svg.append(gLinks, gNew, gNodes);

    if (!reduce) {
      // Intro: base links draw in once, in sequence.
      const t0 = performance.now();
      const intro = now => {
        let done = true;
        base.forEach((l, i) => {
          const p = clamp((now - t0 - 200 - i * 28) / 700);
          if (p < 1) done = false;
          l.set(1 - Math.pow(1 - p, 3));
        });
        if (!done) requestAnimationFrame(intro);
      };
      base.forEach(l => l.set(0));
      requestAnimationFrame(intro);
      newLinks.forEach(l => l.set(0));

      // Pause node animation when the hero is off-screen.
      new IntersectionObserver(([e]) => {
        svg.classList.toggle('is-paused', !e.isIntersecting);
        heroVisible = e.isIntersecting;
      }).observe(svg);
    }
  }
  /* ---------- Statement: split into words ---------- */
  const stmt = doc.querySelector('[data-words]');
  let words = [];
  if (stmt) {
    const out = [];
    let i = 0;
    stmt.childNodes.forEach(node => {
      const accent = node.nodeType === 1;
      node.textContent.split(/(\s+)/).forEach(part => {
        if (!part) return;
        if (/^\s+$/.test(part)) { out.push(part); return; }
        out.push(`<span class="w${accent ? ' w--accent' : ''}" data-w="${part}" style="--i:${i++}">${part}</span>`);
      });
    });
    // Screen readers get the sentence once; the animated word spans are hidden from them.
    const text = stmt.textContent.trim();
    stmt.innerHTML = `<span class="visually-hidden">${text}</span><span aria-hidden="true">${out.join('')}</span>`;
    words = [...stmt.querySelectorAll('.w')];
  }

  /* ---------- How we work: pinned steps ---------- */
  const stepsEl = doc.querySelector('.steps');
  const steps = stepsEl ? [...stepsEl.querySelectorAll('.step')] : [];
  const marks = stepsEl ? [...stepsEl.querySelectorAll('.steps__marks li')] : [];
  if (stepsEl && reduce) stepsEl.classList.add('is-static');
  const setStep = idx => steps.forEach((s, i) => {
    s.classList.toggle('is-active', i === idx);
    s.classList.toggle('is-done', i < idx);
    if (marks[i]) marks[i].classList.toggle('is-active', i <= idx);
  });
  setStep(0);

  /* ---------- Scroll loop (transform/opacity only) ---------- */
  const progress = el => {
    const r = el.getBoundingClientRect();
    return clamp(-r.top / Math.max(1, r.height - innerHeight));
  };
  let ticking = false;
  const onScroll = () => {
    ticking = false;
    if (reduce) return;
    if (svg && heroVisible) {
      const p = clamp(scrollY / (innerHeight * 0.8));
      newLinks.forEach((l, i) => {
        const s = clamp((p - i * 0.07) / 0.35);
        l.set(1 - Math.pow(1 - s, 3));
      });
    }
    if (stmt && !cssScroll) {
      const p = progress(stmt.closest('.statement'));
      words.forEach((w, i) => w.style.setProperty('--o', clamp((p - 0.06 - i * 0.11) / 0.1).toFixed(3)));
    }
    if (stepsEl) {
      const p = progress(stepsEl);
      stepsEl.style.setProperty('--p', p.toFixed(4));
      setStep(Math.min(steps.length - 1, Math.floor(p * steps.length * 0.999)));
    }
  };
  const requestTick = () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } };
  addEventListener('scroll', requestTick, { passive: true });
  addEventListener('resize', requestTick);
  onScroll();
  if (reduce && words.length) words.forEach(w => w.style.setProperty('--o', 1));

  /* ---------- Reveal fallback (browsers without scroll-driven animations) ---------- */
  if (!cssScroll && !reduce && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
    }), { rootMargin: '0px 0px -10% 0px' });
    doc.querySelectorAll('.reveal').forEach(el => io.observe(el));
  }

  /* ---------- Open roles from shared/roles.json ---------- */
  const rolesEl = doc.querySelector('[data-roles]');
  if (rolesEl) {
    const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    fetch('../shared/roles.json', { cache: 'no-store' })
      .then(r => r.ok ? r.json() : [])
      .then(roles => {
        if (!Array.isArray(roles) || !roles.length) return;
        rolesEl.innerHTML = `<ul class="role-list">${roles.map(r => `
          <li class="role"><a href="${esc(r.link || 'mailto:info@hiredigitalent.com')}">
            <span class="role__title">${esc(r.title)}</span>
            <span class="role__meta">${esc(r.area)}</span>
            <span class="role__meta">${esc(r.location)} · ${esc(r.type)}</span>
            <span aria-hidden="true">→</span>
          </a></li>`).join('')}</ul>`;
      })
      .catch(() => { /* keep the empty state */ });
  }
})();
