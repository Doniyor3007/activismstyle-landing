/* Yangi yil bezaklari: minimal chiroqlar, sovg'a qutisi, piksel archa, qor bola, qor parchalari */
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* --- Minimal chiroqlar: qor parchasi shaklida, to'g'ri sim --- */
  const header = document.querySelector('header');
  if (header) {
    const box = document.createElement('div');
    box.className = 'ny-lights';
    box.setAttribute('aria-hidden', 'true');
    header.appendChild(box);
    const colors = ['#ff5a5a', '#ffd34d', '#5dff9a', '#5cc8ff', '#ff7ae0', '#ffffff'];
    const flake = '<svg viewBox="-6 -6 12 12"><g stroke="currentColor" stroke-width="1.3" stroke-linecap="round" fill="none"><path d="M0-5V5M-4.33-2.5L4.33 2.5M-4.33 2.5L4.33-2.5"/><path d="M-1.4-3.8L0-2.5 1.4-3.8M-1.4 3.8L0 2.5 1.4 3.8" stroke-width=".9"/></g></svg>';
    const draw = () => {
      const n = Math.max(8, Math.round(header.clientWidth / (innerWidth < 600 ? 34 : 44)));
      const T = 4.2;
      let html = '';
      for (let i = 0; i < n; i++) html += `<span class="ny-flake" style="--c:${colors[i % colors.length]};--t:${T}s;--d:${-(T - (i / n) * T).toFixed(2)}s">${flake}</span>`;
      box.innerHTML = html;
    };
    draw();
    let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(draw, 200); });
  }

  /* --- Sovg'a qutisi --- */
  const art = document.querySelector('.heroart');
  if (art) {
    art.insertAdjacentHTML('beforeend', `
<svg class="ny-gift" viewBox="0 0 100 100" aria-hidden="true">
  <defs>
    <linearGradient id="nyBox" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e3313a"/><stop offset="1" stop-color="#8f1218"/></linearGradient>
    <linearGradient id="nyRib" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b8862e"/><stop offset=".5" stop-color="#f6dc8f"/><stop offset="1" stop-color="#b8862e"/></linearGradient>
  </defs>
  <g class="spark" fill="#ffe9a8"><path d="M30 22l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/><path d="M70 16l1.5 3.5 3.5 1.5-3.5 1.5-1.5 3.5-1.5-3.5-3.5-1.5 3.5-1.5z"/></g>
  <rect x="16" y="50" width="68" height="44" rx="4" fill="url(#nyBox)"/>
  <rect x="44" y="50" width="12" height="44" fill="url(#nyRib)"/>
  <g class="lid">
    <rect x="11" y="38" width="78" height="15" rx="4" fill="#c8222b"/>
    <rect x="43" y="38" width="14" height="15" fill="url(#nyRib)"/>
    <path d="M50 38c-6-12-22-16-24-8-2 7 12 9 24 8z" fill="url(#nyRib)"/>
    <path d="M50 38c6-12 22-16 24-8 2 7-12 9-24 8z" fill="url(#nyRib)"/>
    <circle cx="50" cy="37" r="5" fill="#f6dc8f"/>
  </g>
</svg>`);
  }

  /* --- Piksel archa (kod bilan chizilgan) --- */
  const hero = document.querySelector('.hero .wrap');
  const h1 = hero && hero.querySelector('h1');
  const cta = hero && hero.querySelector('.cta');
  if (hero && h1 && cta) {
    const GW = 40, GH = 96, cx = 20;
    let seed = 7; const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
    const px = Array.from({ length: GH }, () => Array(GW).fill(null));
    const set = (x, y, c) => { if (x >= 0 && x < GW && y >= 0 && y < GH) px[y][x] = c; };
    const greens = ['#0a2a18', '#103d25', '#185433', '#226d42', '#338a55', '#53a96b'];
    const tiers = [[6, 30, 1, 10], [20, 50, 4, 14], [38, 70, 6, 17], [56, 84, 8, 19.5]];
    for (let y = 6; y < 84; y++) {
      let hw = -1, tipRow = false;
      for (const [y0, y1, w0, w1] of tiers) if (y >= y0 && y < y1) {
        const w = w0 + (w1 - w0) * (y - y0) / (y1 - y0);
        if (w > hw) { hw = w; tipRow = y >= y1 - 3; }
      }
      for (let x = 0; x < GW; x++) {
        const dx = x + 0.5 - cx;
        if (Math.abs(dx) > hw) continue;
        if (tipRow && Math.abs(dx) > hw - 4 && (x % 4) > 1) continue; // shox uchlari
        const sh = dx / hw;
        let i = Math.round(2.7 - sh * 1.5 + (rnd() - 0.5) * 1.8 - (Math.abs(sh) > 0.85 ? 0.8 : 0));
        set(x, y, greens[Math.max(0, Math.min(5, i))]);
      }
    }
    for (let y = 82; y < 90; y++) for (let x = cx - 3; x < cx + 3; x++) set(x, y, x < cx ? '#5e3c23' : '#45291a');
    const box = (x0, y0, x1, y1, c, cs, rib, rx, ry) => {
      for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) set(x, y, x === x1 || y === y1 ? cs : c);
      for (let y = y0; y <= y1; y++) { set(rx, y, rib); set(rx + 1, y, rib); }
      for (let x = x0; x <= x1; x++) set(x, ry, rib);
      [[-3, -2], [-2, -1], [-1, -1], [2, -1], [3, -1], [4, -2], [0, -1], [1, -1]].forEach(([a, b]) => set(rx + a, y0 + b, rib));
    };
    box(2, 81, 16, 95, '#d2ac62', '#a8843f', '#c41e2a', 8, 87);
    box(23, 85, 37, 95, '#f1e9da', '#c9bea8', '#c41e2a', 29, 90);
    box(15, 89, 23, 95, '#b51f2a', '#861620', '#e9c46a', 18, 92);
    const star = [[0, 0], [0, 1], [0, 2], [0, 3], [0, 4], [-1, 2], [-2, 2], [1, 2], [2, 2], [-1, 1], [1, 1], [-1, 3], [1, 3], [-2, 4], [2, 4], [0, -1], [-3, 2], [3, 2]];
    const lights = [];
    for (let k = 0; k < 7; k++) for (let x = 1; x < GW - 1; x += 3) {
      const y = Math.round(9 + k * 11 + (x - cx) * 0.42 + Math.sin(x * 0.5) * 1.2);
      if (y > 6 && y < 82 && px[y] && px[y][x] && greens.includes(px[y][x])) {
        const r = rnd();
        lights.push({ x, y, c: r < 0.68 ? [255, 241, 196] : r < 0.9 ? [255, 206, 102] : [255, 96, 84], ph: rnd() * 6.28, sp: 1.5 + rnd() * 2.5 });
      }
    }
    for (let k = 0; k < 12; k++) { // bezak sharlar
      const x = 4 + Math.floor(rnd() * 32), y = 14 + Math.floor(rnd() * 66);
      if (px[y][x] && greens.includes(px[y][x]) && !lights.some(l => Math.abs(l.x - x) < 2 && Math.abs(l.y - y) < 2)) set(x, y, rnd() < 0.5 ? '#d1323f' : '#e7c46a');
    }
    const el = document.createElement('div');
    el.className = 'ny-tree';
    el.setAttribute('aria-hidden', 'true');
    const base = document.createElement('canvas'), glow = document.createElement('canvas');
    glow.className = 'glow';
    base.width = glow.width = GW; base.height = glow.height = GH;
    el.append(glow, base);
    const bctx = base.getContext('2d'), gctx = glow.getContext('2d');
    const off = document.createElement('canvas'); off.width = GW; off.height = GH;
    const octx = off.getContext('2d');
    for (let y = 0; y < GH; y++) for (let x = 0; x < GW; x++) if (px[y][x]) { octx.fillStyle = px[y][x]; octx.fillRect(x, y, 1, 1); }
    const paint = (t) => {
      bctx.clearRect(0, 0, GW, GH); bctx.drawImage(off, 0, 0);
      gctx.clearRect(0, 0, GW, GH);
      const sb = 0.75 + 0.25 * Math.sin(t * 2);
      for (const [a, b] of star) {
        bctx.fillStyle = `rgba(255,${200 + 40 * sb | 0},90,1)`; bctx.fillRect(cx + a, 1 + b, 1, 1);
        gctx.fillStyle = `rgba(255,214,110,${0.8 * sb})`; gctx.fillRect(cx + a - 1, b, 3, 3);
      }
      for (const l of lights) {
        const v = 0.25 + 0.75 * Math.max(0, Math.sin(t * l.sp + l.ph));
        const [r, g, b] = l.c;
        bctx.fillStyle = `rgba(${r},${g},${b},${0.35 + 0.65 * v})`; bctx.fillRect(l.x, l.y, 1, 1);
        gctx.fillStyle = `rgba(${r},${g},${b},${v})`; gctx.fillRect(l.x - 1, l.y - 1, 3, 3);
      }
    };
    const layout = () => {
      const col = h1.parentElement;
      col.style.paddingLeft = ''; hero.style.gridTemplateColumns = '';
      let wide = innerWidth >= 1100;
      if (wide) {
        if (el.parentElement !== hero) { el.classList.remove('inline'); hero.appendChild(el); }
        const cr = col.getBoundingClientRect(), hr0 = hero.getBoundingClientRect();
        const gap = parseFloat(getComputedStyle(hero).columnGap) || 40;
        const estH = cta.getBoundingClientRect().bottom - h1.getBoundingClientRect().top;
        const w0 = Math.round(estH * GW / GH), pad = Math.max(0, w0 + 30 - (cr.left - 12));
        if (pad > 0) {
          const imgW = hr0.width - (cr.width + pad) - gap;
          if (imgW < 340) wide = false;
          else { hero.style.gridTemplateColumns = `${cr.width + pad}px minmax(0,1fr)`; col.style.paddingLeft = pad + 'px'; }
        }
      }
      if (wide) {
        const hr = hero.getBoundingClientRect(), a = h1.getBoundingClientRect(), b = cta.getBoundingClientRect();
        const h = b.bottom - a.top, w = Math.round(h * GW / GH);
        const textLeft = col.getBoundingClientRect().left + (parseFloat(col.style.paddingLeft) || 0);
        Object.assign(el.style, { width: w + 'px', height: h + 'px', left: (textLeft - w - 22 - hr.left) + 'px', top: (a.top - hr.top) + 'px' });
      } else {
        col.style.paddingLeft = ''; hero.style.gridTemplateColumns = '';
        if (el.parentElement !== cta) { el.classList.add('inline'); cta.insertBefore(el, cta.firstChild); }
        Object.assign(el.style, { width: '34px', height: '82px', left: '', top: '' });
      }
    };
    layout();
    let lt; addEventListener('resize', () => { clearTimeout(lt); lt = setTimeout(layout, 150); });
    document.fonts && document.fonts.ready.then(layout);
    let vis = true, lastP = 0;
    if ('IntersectionObserver' in window) new IntersectionObserver(e => { vis = e[0].isIntersecting; }).observe(el);
    const loop = (now) => { if (vis && !document.hidden && now - lastP > 90) { lastP = now; paint(now / 1000); } requestAnimationFrame(loop); };
    paint(0);
    if (!reduce) requestAnimationFrame(loop);
  }

  /* --- Qor bola 1-2-3-4 raqamlari ustida sakraydi --- */
  const stepsBox = document.querySelector('.steps');
  if (stepsBox && !reduce) {
    const steps = [...stepsBox.querySelectorAll('.step')];
    const sm = document.createElement('div');
    sm.className = 'ny-snowman';
    sm.setAttribute('aria-hidden', 'true');
    sm.innerHTML = `<svg viewBox="0 0 30 40" width="30" height="40">
      <circle cx="15" cy="29" r="9.5" fill="#f4f6f8"/><circle cx="15" cy="29" r="9.5" fill="url(#nySm)"/>
      <circle cx="15" cy="15" r="7" fill="#fbfcfd"/>
      <defs><radialGradient id="nySm" cx=".35" cy=".3" r=".8"><stop offset=".6" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#9fb3c8" stop-opacity=".55"/></radialGradient></defs>
      <path d="M8 19.5h14v3.2H8z" fill="#c8222b"/><path d="M18 21h3.2v7H18z" fill="#c8222b"/>
      <rect x="9" y="7" width="12" height="2" rx="1" fill="#1e1a17"/><rect x="11" y="0.5" width="8" height="7" rx="1" fill="#1e1a17"/><rect x="11" y="5" width="8" height="1.4" fill="#d9ae52"/>
      <circle cx="12.6" cy="13.6" r="1" fill="#1e1a17"/><circle cx="17.4" cy="13.6" r="1" fill="#1e1a17"/>
      <path d="M15 15.4l5 1.2-5 1z" fill="#f08a24"/>
      <circle cx="15" cy="26.5" r="1" fill="#1e1a17"/><circle cx="15" cy="30" r="1" fill="#1e1a17"/><circle cx="15" cy="33.5" r="1" fill="#1e1a17"/>
      <path d="M6 26l-5-4M24 26l5-4" stroke="#6b4a2e" stroke-width="1.4" stroke-linecap="round"/>
    </svg>`;
    stepsBox.appendChild(sm);
    let pts = [];
    const measure = () => {
      const r0 = stepsBox.getBoundingClientRect();
      pts = steps.map(s => { const r = s.getBoundingClientRect(); return { x: r.left - r0.left + 22 + 18 - 15, y: r.top - r0.top - 19 - 40 + 3, cx: r.left - r0.left + 40, cy: r.top - r0.top - 1 }; });
    };
    measure();
    addEventListener('resize', measure);
    const tr = (x, y, sx = 1, sy = 1) => `translate(${x}px,${y}px) scale(${sx},${sy})`;
    sm.style.transformOrigin = '15px 40px';
    sm.style.transform = tr(pts[0].x, pts[0].y - 60);
    sm.style.opacity = '0';
    const burst = (p) => {
      for (let k = 0; k < 10; k++) {
        const d = document.createElement('span'); d.className = 'ny-burst';
        d.style.left = p.cx + 'px'; d.style.top = p.cy + 'px';
        stepsBox.appendChild(d);
        const ang = (k / 10) * Math.PI * 2, dist = 22 + Math.random() * 16;
        d.animate([{ transform: 'translate(0,0) scale(1)', opacity: 1 }, { transform: `translate(${Math.cos(ang) * dist}px,${Math.sin(ang) * dist}px) scale(.3)`, opacity: 0 }], { duration: 650, easing: 'cubic-bezier(.2,.7,.3,1)' }).onfinish = () => d.remove();
      }
    };
    const hit = (i) => { const s = steps[i]; s.classList.remove('ny-hit'); void s.offsetWidth; s.classList.add('ny-hit'); burst(pts[i]); setTimeout(() => s.classList.remove('ny-hit'), 950); };
    const jump = (a, b) => {
      const H = 46 + Math.abs(b.y - a.y) * 0.3, kf = [];
      for (let k = 0; k <= 12; k++) {
        const t = k / 12, x = a.x + (b.x - a.x) * t, y = a.y + (b.y - a.y) * t - 4 * H * t * (1 - t);
        const s = k === 0 ? [1.08, 0.88] : k === 1 ? [0.94, 1.08] : [1, 1];
        kf.push({ transform: tr(x, y, s[0], s[1]), offset: t * 0.88 });
      }
      kf.push({ transform: tr(b.x, b.y, 1.14, 0.82), offset: 0.94 });
      kf.push({ transform: tr(b.x, b.y), offset: 1 });
      return sm.animate(kf, { duration: 760, easing: 'linear', fill: 'forwards' }).finished;
    };
    const wait = (ms) => new Promise(r => setTimeout(r, ms));
    let visible = false, running = false;
    let cur = -1, dir = 1;
    const run = async () => {
      if (running) return; running = true;
      measure();
      if (cur < 0) {
        await sm.animate([{ transform: tr(pts[0].x, pts[0].y - 70), opacity: 0 }, { transform: tr(pts[0].x, pts[0].y), opacity: 1, offset: 0.8 }, { transform: tr(pts[0].x, pts[0].y, 1.14, 0.82), opacity: 1, offset: 0.9 }, { transform: tr(pts[0].x, pts[0].y), opacity: 1 }], { duration: 650, easing: 'ease-in', fill: 'forwards' }).finished;
        sm.style.opacity = '1'; cur = 0; hit(0);
      }
      while (visible) {
        await wait(cur === 0 || cur === pts.length - 1 ? 900 : 600);
        if (!visible) break;
        measure();
        let next = cur + dir;
        if (next < 0 || next >= pts.length) { dir = -dir; next = cur + dir; }
        await jump(pts[cur], pts[next]); cur = next; hit(cur);
      }
      running = false;
    };
    addEventListener('resize', () => { if (cur >= 0) { measure(); sm.getAnimations().forEach(a => a.cancel()); sm.style.transform = tr(pts[cur].x, pts[cur].y); } });
    if ('IntersectionObserver' in window) new IntersectionObserver(e => { visible = e[0].isIntersecting && !document.hidden; if (visible) run(); }, { threshold: 0.3 }).observe(stepsBox);
  }

  /* --- Qor parchalari --- */
  if (reduce) return;
  const cv = document.createElement('canvas');
  cv.id = 'ny-snow';
  cv.setAttribute('aria-hidden', 'true');
  document.body.appendChild(cv);
  const ctx = cv.getContext('2d');
  let W = 0, H = 0, dpr = 1, flakes = [];
  const count = () => (innerWidth < 700 ? 35 : 70);
  const make = (top) => ({
    x: Math.random() * W, y: top ? -10 : Math.random() * H,
    r: 1 + Math.random() * 2.8, s: 0.35 + Math.random() * 0.9,
    w: Math.random() * Math.PI * 2, ws: 0.004 + Math.random() * 0.012,
    star: Math.random() < 0.22, a: 0.45 + Math.random() * 0.5, rot: Math.random() * 6
  });
  const size = () => {
    dpr = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight;
    cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = count();
    while (flakes.length < n) flakes.push(make(false));
    flakes.length = n;
  };
  const star = (f) => {
    const R = f.r * 2.4;
    ctx.save(); ctx.translate(f.x, f.y); ctx.rotate(f.rot);
    ctx.strokeStyle = `rgba(255,255,255,${f.a})`; ctx.lineWidth = 1; ctx.beginPath();
    for (let k = 0; k < 6; k++) {
      ctx.moveTo(0, 0); ctx.lineTo(0, -R);
      ctx.moveTo(0, -R * 0.55); ctx.lineTo(R * 0.25, -R * 0.75);
      ctx.moveTo(0, -R * 0.55); ctx.lineTo(-R * 0.25, -R * 0.75);
      ctx.rotate(Math.PI / 3);
    }
    ctx.stroke(); ctx.restore();
  };
  let last = performance.now(), raf = 0;
  const tick = (now) => {
    const dt = Math.min(50, now - last) / 16.7; last = now;
    ctx.clearRect(0, 0, W, H);
    for (const f of flakes) {
      f.y += f.s * dt; f.w += f.ws * dt; f.x += Math.sin(f.w) * 0.5 * dt; f.rot += 0.004 * dt;
      if (f.y > H + 10) Object.assign(f, make(true));
      if (f.x > W + 10) f.x = -10; else if (f.x < -10) f.x = W + 10;
      if (f.star) star(f);
      else { ctx.beginPath(); ctx.fillStyle = `rgba(255,255,255,${f.a})`; ctx.arc(f.x, f.y, f.r, 0, 6.283); ctx.fill(); }
    }
    raf = requestAnimationFrame(tick);
  };
  size(); addEventListener('resize', size);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) cancelAnimationFrame(raf); else { last = performance.now(); raf = requestAnimationFrame(tick); }
  });
  raf = requestAnimationFrame(tick);
})();
