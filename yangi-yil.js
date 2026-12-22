/* Yangi yil bezaklari: chiroqlar, sovg'a qutisi, Qorbobo, qor parchalari */
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* --- Archa chiroqlari --- */
  const header = document.querySelector('header');
  if (header) {
    const box = document.createElement('div');
    box.className = 'ny-lights';
    box.setAttribute('aria-hidden', 'true');
    header.appendChild(box);
    const colors = ['#ff3b3b', '#ffd34d', '#3dff7a', '#3db8ff', '#ff5ad1', '#ff9a3d'];
    const draw = () => {
      const w = header.clientWidth, gap = w < 600 ? 46 : 58, n = Math.max(6, Math.round(w / gap));
      const step = w / n, sag = 12;
      let d = 'M0 2', html = '';
      for (let i = 0; i < n; i++) {
        const x0 = i * step, x1 = x0 + step;
        d += ` Q${x0 + step / 2} ${2 + sag * 2} ${x1} 2`;
      }
      for (let i = 0; i < n; i++) {
        const x = i * step + step / 2, y = 2 + sag; // egri chiziq o'rtasi
        const c = colors[i % colors.length];
        html += `<span class="ny-bulb" style="left:${x}px;top:${y}px;--c:${c};--d:-${(i % 6) * 0.5}s;--t:3s"><i></i></span>`;
      }
      box.innerHTML = `<svg viewBox="0 0 ${w} 34" preserveAspectRatio="none"><path class="wire" d="${d}"/></svg>${html}`;
    };
    draw();
    let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(draw, 150); });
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

  /* --- Qorbobo --- */
  const pri = document.querySelector('.hero .cta .btn.pri');
  if (pri) {
    const wrap = document.createElement('span');
    wrap.className = 'ny-cta-pri';
    pri.parentNode.insertBefore(wrap, pri);
    wrap.appendChild(pri);
    wrap.insertAdjacentHTML('beforeend', `
<svg class="ny-santa" viewBox="0 0 80 100" aria-hidden="true">
  <g class="body">
    <ellipse cx="40" cy="96" rx="22" ry="3" fill="rgba(0,0,0,.35)"/>
    <rect x="28" y="84" width="9" height="11" rx="3" fill="#2a2420"/><rect x="43" y="84" width="9" height="11" rx="3" fill="#2a2420"/>
    <path d="M22 86c0-22 6-40 18-40s18 18 18 40z" fill="#d4232c"/>
    <rect x="22" y="70" width="36" height="7" fill="#1e1a17"/><rect x="36" y="69" width="9" height="9" rx="1.5" fill="none" stroke="#f3d58a" stroke-width="2"/>
    <path d="M22 84h36v4H22z" fill="#f4f1ea"/>
    <path d="M58 54c6 6 8 14 6 22" stroke="#d4232c" stroke-width="8" stroke-linecap="round" fill="none"/>
    <circle cx="64" cy="77" r="4.5" fill="#1e1a17"/>
    <circle cx="40" cy="36" r="12" fill="#f2c7a5"/>
    <path d="M27 38c0 14 6 22 13 22s13-8 13-22c-4 4-9 5-13 5s-9-1-13-5z" fill="#f7f5f0"/>
    <path d="M33 44c3-3 11-3 14 0-3 2-11 2-14 0z" fill="#fff"/>
    <circle cx="35.5" cy="34" r="1.6" fill="#2a2420"/><circle cx="44.5" cy="34" r="1.6" fill="#2a2420"/>
    <circle cx="40" cy="38.5" r="2.3" fill="#e79a86"/>
    <path d="M27 30c2-14 22-20 30-6l-1 4c-7-2-20-2-29 2z" fill="#d4232c"/>
    <g class="pom"><path d="M50 22c4-6 8-10 4-14" stroke="#d4232c" stroke-width="6" stroke-linecap="round" fill="none"/><circle cx="53" cy="8" r="4.5" fill="#fff"/></g>
    <rect x="26" y="27" width="31" height="6" rx="3" fill="#f7f5f0"/>
  </g>
  <g class="arm">
    <path d="M36 50C26 50 16 48 9 45" stroke="#d4232c" stroke-width="8" stroke-linecap="round" fill="none"/>
    <path d="M15 42v8" stroke="#f4f1ea" stroke-width="3"/>
    <circle cx="7" cy="44.5" r="4.8" fill="#1e1a17"/>
  </g>
</svg>`);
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
