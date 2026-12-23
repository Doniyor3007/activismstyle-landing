/* Yangi yil bezaklari: minimal chiroqlar, sovg'a qutisi, 3D archa, qor bola, qor parchalari */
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

  /* --- 3D archa (Blender render) + kod bilan yonib-o'chadigan chiroqlar --- */
  const hero = document.querySelector('.hero .wrap');
  const h1 = hero && hero.querySelector('h1');
  const cta = hero && hero.querySelector('.cta');
  if (hero && h1 && cta) {
    const META = {"w":462,"h":825,"b":[[0.1883,0.7894],[0.2597,0.7944],[0.3637,0.796],[0.4853,0.7932],[0.6058,0.7859],[0.7075,0.7743],[0.7762,0.7601],[0.2043,0.7013],[0.2557,0.7046],[0.3396,0.7057],[0.4442,0.7036],[0.554,0.698],[0.6527,0.6893],[0.7263,0.678],[0.7657,0.6654],[0.2623,0.6166],[0.3271,0.6166],[0.4139,0.6146],[0.5103,0.6101],[0.6021,0.6032],[0.6761,0.5943],[0.7227,0.5842],[0.2785,0.5301],[0.3256,0.529],[0.3947,0.5264],[0.476,0.5224],[0.5576,0.5167],[0.6279,0.5097],[0.6775,0.5015],[0.3027,0.4452],[0.3346,0.4426],[0.3868,0.4395],[0.4522,0.4355],[0.5212,0.4304],[0.5841,0.4245],[0.6324,0.4179],[0.6602,0.4109],[0.353,0.3576],[0.39,0.3536],[0.4394,0.3493],[0.4942,0.3445],[0.5466,0.3391],[0.5896,0.3337],[0.6177,0.3279],[0.38,0.2736],[0.4038,0.269],[0.438,0.2642],[0.4777,0.2593],[0.5172,0.2544],[0.5513,0.2493],[0.5756,0.2442],[0.4278,0.1853],[0.4482,0.1803],[0.4726,0.1752],[0.4975,0.1703],[0.5194,0.1655],[0.5357,0.1607],[0.5447,0.1561],[0.4275,0.4096],[0.7611,0.711],[0.6594,0.5506],[0.3116,0.4997],[0.3492,0.35],[0.3604,0.2972],[0.3532,0.4786],[0.2213,0.8131],[0.3373,0.4092],[0.55,0.1921],[0.7036,0.5762],[0.533,0.6632],[0.2987,0.8055],[0.6174,0.3661],[0.3878,0.7132],[0.3495,0.3474],[0.5592,0.3867],[0.2819,0.7853],[0.456,0.1798],[0.4841,0.226],[0.5711,0.2979],[0.4845,0.5596],[0.5409,0.5851],[0.4521,0.2357],[0.4828,0.5356],[0.2824,0.614],[0.3121,0.6407],[0.6553,0.5086],[0.3885,0.5824],[0.4077,0.2337],[0.6383,0.3902]],"s":[0.4881,0.0436]};
    const GW = META.w, GH = META.h;
    const el = document.createElement('div');
    el.className = 'ny-tree';
    el.setAttribute('aria-hidden', 'true');
    const img = new Image();
    img.src = '/archa-3d.webp'; img.alt = ''; img.decoding = 'async'; img.width = GW; img.height = GH;
    const cv = document.createElement('canvas');
    el.append(img, cv);
    const ctx = cv.getContext('2d');
    let seed = 5; const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
    const bulbs = META.b.map(([x, y]) => ({ x, y, ph: rnd() * 6.28, sp: 1.2 + rnd() * 2.2, warm: rnd() }));
    let cw = 0, ch = 0, dpr = 1;
    const fit = () => {
      dpr = Math.min(devicePixelRatio || 1, 2);
      cw = el.clientWidth; ch = el.clientHeight;
      cv.width = Math.max(1, (cw + 60) * dpr); cv.height = Math.max(1, (ch + 80) * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 30 * dpr, 50 * dpr);
    };
    let speed = 1, target = 1, clock = 0;
    el.addEventListener('pointerenter', () => { target = 4.5; });
    el.addEventListener('pointerleave', () => { target = 1; });
    const paint = (dt) => {
      speed += (target - speed) * Math.min(1, dt * 4);
      clock += dt * speed;
      ctx.clearRect(-30, -50, cw + 60, ch + 80);
      ctx.globalCompositeOperation = 'lighter';
      const r0 = Math.max(3, cw * 0.022), hot = (speed - 1) / 3.5;
      for (const b of bulbs) {
        const v = Math.max(0, Math.sin(clock * b.sp + b.ph));
        const k = v * v * (0.75 + 0.35 * hot);
        if (k < 0.02) continue;
        const x = b.x * cw, y = b.y * ch, r = r0 * (1.2 + k * 1.8);
        const g = ctx.createRadialGradient(x, y, 0, x, y, r);
        const c = b.warm < 0.75 ? '255,214,140' : '255,170,90';
        g.addColorStop(0, `rgba(255,250,230,${0.95 * k})`); g.addColorStop(0.25, `rgba(${c},${0.55 * k})`); g.addColorStop(1, `rgba(${c},0)`);
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.283); ctx.fill();
      }
      const sx = META.s[0] * cw, sy = META.s[1] * ch, sk = 0.55 + 0.45 * Math.sin(clock * 1.6), sr = cw * (0.13 + 0.04 * sk);
      const sg = ctx.createRadialGradient(sx, sy, 0, sx, sy, sr);
      sg.addColorStop(0, `rgba(255,236,170,${0.7 * sk + 0.2})`); sg.addColorStop(0.3, `rgba(255,190,80,${0.35 * sk})`); sg.addColorStop(1, 'rgba(255,170,60,0)');
      ctx.fillStyle = sg; ctx.beginPath(); ctx.arc(sx, sy, sr, 0, 6.283); ctx.fill();
      ctx.globalCompositeOperation = 'source-over';
    };
    const layout = () => {
      const col = h1.parentElement;
      col.style.paddingLeft = ''; hero.style.gridTemplateColumns = '';
      let wide = innerWidth >= 1100;
      if (wide) {
        if (el.parentElement !== hero) { el.classList.remove('inline'); hero.appendChild(el); }
        const hr = hero.getBoundingClientRect(), gap = parseFloat(getComputedStyle(hero).columnGap) || 40;
        const origW = col.getBoundingClientRect().width, free = col.getBoundingClientRect().left - 12;
        let pad = 0, textW = origW;
        for (let k = 0; k < 4; k++) {
          const h = cta.getBoundingClientRect().bottom - h1.getBoundingClientRect().top, w = h * GW / GH;
          pad = Math.max(0, Math.ceil(w + 30 - free));
          textW = Math.max(560, Math.min(origW, hr.width - pad - gap - 400));
          if (hr.width - pad - gap - textW < 330) { wide = false; break; }
          hero.style.gridTemplateColumns = `${Math.round(pad + textW)}px minmax(0,1fr)`;
          col.style.paddingLeft = pad + 'px';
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
        const iw = innerWidth >= 900 ? 66 : 50; Object.assign(el.style, { width: iw + 'px', height: Math.round(iw * GH / GW) + 'px', left: '', top: '' });
      }
      fit();
    };
    layout();
    let lt; addEventListener('resize', () => { clearTimeout(lt); lt = setTimeout(layout, 150); });
    document.fonts && document.fonts.ready.then(layout);
    let vis = true, last = performance.now();
    if ('IntersectionObserver' in window) new IntersectionObserver(e => { vis = e[0].isIntersecting; }).observe(el);
    const loop = (now) => {
      const dt = Math.min(0.1, (now - last) / 1000);
      if (vis && !document.hidden && dt > 0.033) { last = now; paint(dt); }
      else if (!vis || document.hidden) last = now;
      requestAnimationFrame(loop);
    };
    if (!reduce) requestAnimationFrame(loop);
  }

  /* --- Qor bola 1-2-3-4 raqamlari ustida sakraydi --- */
  const stepsBox = document.querySelector('.steps');
  if (stepsBox && !reduce) {
    const steps = [...stepsBox.querySelectorAll('.step')];
    const sm = document.createElement('div');
    sm.className = 'ny-snowman';
    sm.setAttribute('aria-hidden', 'true');
    sm.innerHTML = `<svg viewBox="0 0 30 40" width="36" height="48">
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
      pts = steps.map(s => { const r = s.getBoundingClientRect(); return { x: r.left - r0.left + 22 + 18 - 18, y: r.top - r0.top - 19 - 48 + 3, cx: r.left - r0.left + 40, cy: r.top - r0.top - 1 }; });
    };
    measure();
    addEventListener('resize', measure);
    const tr = (x, y, sx = 1, sy = 1) => `translate(${x}px,${y}px) scale(${sx},${sy})`;
    sm.style.transformOrigin = '18px 48px';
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
