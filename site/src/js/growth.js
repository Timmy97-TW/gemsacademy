// 點・線・面 (#portfolio): one stage of photographs, as large as the window, moved by the page's scroll.
//   點  five round photographs: a mentor, the largest, and the four foundations around it
//   線  the five shrink to beads at the start of a line; the line climbs across the window and each photograph
//       on it opens from a point as the line reaches it, the last one the largest
//   面  every photograph loses its corners and settles into one grid that runs to the window's edges, the earlier
//       years' opening from points of their own; every photograph keeps its own colours
// A photograph's box and its corner radius are set in px each frame. The section is pinned for its length (CSS,
// .is-live); the inline script in home.mjs adds .is-live only where motion is welcome, otherwise the stills show.
const sec = document.querySelector('[data-growth].is-live');
if (sec) init(sec);

// 申請表 (#application)：滑到時，表單自己填一次。游標走過每一格，字逐一打出來（字數跟著跑），年級與選項依序勾上；
// 旁邊的照片由一張變兩張：先是種幼苗那張佔滿整塊；打活動描述的那幾秒，鏡頭慢慢拉遠、讓出右邊，開花的植株從中間打開（CSS 的 --g，0 到 1）。
// 照片在表單上面的寬度（手機、平板），照片進到畫面就開始。
// 只動一次；滑走就直接填完。沒有這段程式，或系統設定減少動態時，看到的就是填好的樣子。版面從頭到尾不動：還沒打到的字先佔著位置，只是透明。
const sheet = document.querySelector('[data-appf]');
if (sheet && !matchMedia('(prefers-reduced-motion: reduce)').matches && sheet.getBoundingClientRect().top > innerHeight) fill(sheet);

function fill(sheet) {
  const all = (q, el = sheet) => [...el.querySelectorAll(q)];
  const pics = sheet.closest('.appf').querySelector('.appf__photos');
  const stacked = pics.getBoundingClientRect().bottom <= sheet.getBoundingClientRect().top;
  const caret = document.createElement('i'); caret.className = 'appf__caret';
  const steps = []; // [ms before it, what happens]

  // a line of text: the typed part, and the rest, which keeps its place but does not show
  function type(el, box, ms, count) {
    const s = el.textContent, w = document.createElement('span'), on = document.createElement('span'), off = document.createElement('span');
    const set = n => { on.textContent = s.slice(0, n); off.textContent = s.slice(n); if (count) count.textContent = count.dataset.of.replace('#', n); };
    if (count) count.dataset.of = count.textContent.replace(/^\d+/, '#');
    off.className = 'appf__rest'; w.append(on, off); el.replaceChildren(w); set(0);
    steps.push([150, () => { box.classList.add('is-focus'); on.after(caret); }]);
    for (let n = 1; n <= s.length; n++) steps.push([/[.,:]/.test(s[n - 2] || '') ? ms * 4 : ms, () => set(n)]);
    steps.push([90, () => { box.classList.remove('is-focus'); caret.remove(); }]);
  }
  const tick = (opts, ms) => opts.forEach(o => { o.classList.add('is-wait'); steps.push([ms, () => o.classList.remove('is-wait')]); });

  // the photographs: the box keeps the height it ends with, so nothing under it moves
  let still = false, praf = 0;
  const wide = innerWidth;
  const settle = () => { if (still) return; still = true; cancelAnimationFrame(praf); pics.classList.remove('is-growing'); pics.style.cssText = ''; removeEventListener('resize', turned); };
  const turned = () => { if (innerWidth !== wide) settle(); };
  function grow(ms) {
    let from = 0;
    const f = now => {
      if (still) return;
      from ||= now;
      const t = Math.min(1, (now - from) / ms), g = 0.5 - Math.cos(Math.PI * t) / 2;
      pics.style.setProperty('--g', g.toFixed(4));
      if (t < 1) praf = requestAnimationFrame(f); else settle();
    };
    praf = requestAnimationFrame(f);
  }
  pics.style.setProperty('--h', pics.getBoundingClientRect().height + 'px');
  pics.classList.add('is-growing');
  addEventListener('resize', turned);
  for (const f of all('.appf__open .appf__field')) {
    if (!f.offsetHeight) continue; // the phone leaves one field out
    const box = f.querySelector('.appf__in');
    const long = box && box.textContent.length > 60;
    const from = steps.length;
    if (box) type(box, box, f.classList.contains('appf__field--select') ? 26 : long ? 13 : box.textContent.length < 4 ? 60 : 18, f.querySelector('.appf__max > :last-child'));
    else tick(all('.is-on', f), 240);
    // the photographs take as long as the description does
    if (long && !stacked) { const ms = steps.slice(from).reduce((n, s) => n + s[0], 0); steps.splice(from, 0, [0, () => grow(Math.max(2400, ms))]); }
  }
  for (const row of all('.appf__shut')) { type(row.querySelector('.appf__name'), row, 11); tick(all('.is-on', row), 90); }

  let k = 0, due = 0, raf = 0, begun = false;
  const run = now => {
    if (!due) due = now + steps[0][0];
    while (k < steps.length && now >= due) { steps[k][1](); k++; if (k < steps.length) due = Math.max(due, now - 50) + steps[k][0]; }
    if (k < steps.length) raf = requestAnimationFrame(run); else io.disconnect();
  };
  const io = new IntersectionObserver(es => {
    const e = es[es.length - 1];
    if (!begun && e.intersectionRatio >= 0.3) { begun = true; raf = requestAnimationFrame(run); }
    else if (begun ? !e.isIntersecting : e.boundingClientRect.bottom < 0) { cancelAnimationFrame(raf); while (k < steps.length) steps[k++][1](); if (!stacked || e.boundingClientRect.bottom < 0) settle(); io.disconnect(); }
  }, { threshold: [0, 0.3] });
  io.observe(sheet);

  // photographs above the sheet do not wait for it
  if (stacked) {
    const po = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { po.disconnect(); setTimeout(() => grow(2400), 250); } }, { threshold: 0.6 });
    po.observe(pics);
  }
}

function init(sec) {
  const pin = sec.querySelector('.gr__pin'), stage = sec.querySelector('.gr__stage'), text = sec.querySelector('.gr__text');
  const steps = [...sec.querySelectorAll('.gr__step')];
  const labels = [...stage.querySelectorAll('.gr__label')];
  const thread = stage.querySelector('.gr__thread'), path = thread.querySelector('path');
  const tiles = [...stage.querySelectorAll('.gr__tile')].map((el, i) => ({ el, i, ar: +el.dataset.ar, role: el.dataset.role || '' }));
  const dots = tiles.filter(t => t.role === 'dot'), stops = tiles.filter(t => t.role === 'stop'), rest = tiles.filter(t => !t.role);
  const named = [...dots, ...stops];
  const planes = JSON.parse(stage.dataset.planes);

  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const ease = t => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const out = t => 1 - Math.pow(1 - t, 3);
  const lerp = (a, b, t) => a + (b - a) * t;
  const mix = (A, B, t) => ({ x: lerp(A.x, B.x, t), y: lerp(A.y, B.y, t), w: lerp(A.w, B.w, t), h: lerp(A.h, B.h, t), r: lerp(A.r, B.r, t) });
  // a box about a centre
  const round = (cx, cy, d) => ({ x: cx - d / 2, y: cy - d / 2, w: d, h: d, r: d / 2 });
  const card = (cx, cy, w, ar, r) => ({ x: cx - w / 2, y: cy - w / ar / 2, w, h: w / ar, r });
  const mid = R => ({ x: R.x + R.w / 2, y: R.y + R.h / 2 });

  // where the reading pauses (the middle of each hold), for a click on a step
  const HOLD = [0.04, 0.52, 0.97];
  const GAP = 4;
  let W = 0, H = 0, last = -1, line = null, wide = [];

  // the surface: one grid of equal cells and equal gaps; a photograph takes one cell or a block of them
  function place([cols, rows, at], x, y, w, h) {
    const cw = (w - (cols - 1) * GAP) / cols, ch = (h - (rows - 1) * GAP) / rows;
    for (const [i, c, r, a, b] of at) tiles[i].P = { x: x + c * (cw + GAP), y: y + r * (ch + GAP), w: a * cw + (a - 1) * GAP, h: b * ch + (b - 1) * GAP, r: 0 };
  }

  // the line: a smooth curve through the points, sampled so that any length along it can be found
  function curve(pts) {
    const q = [pts[0], ...pts, pts[pts.length - 1]], xs = [pts[0]], at = [0];
    let len = 0; const cum = [0];
    for (let i = 1; i < q.length - 2; i++) {
      const [a, b, c, d] = [q[i - 1], q[i], q[i + 1], q[i + 2]];
      for (let s = 1; s <= 20; s++) {
        const t = s / 20, f = k => 0.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t * t * t);
        const p = { x: f('x'), y: f('y') }, o = xs[xs.length - 1];
        len += Math.hypot(p.x - o.x, p.y - o.y); xs.push(p); cum.push(len);
      }
      at.push(len);
    }
    path.setAttribute('d', 'M' + xs.map(p => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join('L'));
    path.style.strokeDasharray = `${len} ${len}`;
    return { len, at };
  }

  function layout() {
    const s = pin.getBoundingClientRect(), r = text.getBoundingClientRect();
    W = s.width; H = s.height;
    if (!W || !H) return;
    thread.setAttribute('viewBox', `0 0 ${W} ${H}`);
    for (const t of tiles) t.D = t.L = t.P = null;
    const Tl = r.left - s.left, Tb = r.bottom - s.top, side = innerWidth >= 1024;
    const LAB = 30; // room for a word under a photograph
    let pts;
    if (side) {
      const X = r.right - s.left + 36, w = W - X, top = 92;
      // 點: the mentor in the middle of the open side, three foundations about it, the fourth under the words
      const D = Math.min(H * 0.59, w * 0.6), cx = X + w * 0.47, cy = top + (H - top - LAB) * 0.49;
      const about = (deg, d, gap) => { const a = deg * Math.PI / 180, R = D / 2 + d / 2 + gap; return [clamp(cx + R * Math.cos(a), X + d / 2, W - d / 2 - 20), clamp(cy + R * Math.sin(a), top + d / 2, H - d / 2 - LAB - 8), d]; };
      const u = Math.min(H, w * 1.05);
      const foot = H - Tb - LAB - 24, d4 = clamp(foot * 0.72, 60, u * 0.22);
      dots.forEach((t, i) => { t.D = round(...[[cx, cy, D], about(-34, u * 0.225, 26), about(37, u * 0.185, 24), about(148, u * 0.2, 14), [Tl + (r.width) * 0.46, Tb + 20 + foot * 0.5, d4]][i]); });
      // 線: the beads under the words, then the climb across the whole window
      // (U: the measure of the photographs on it, so that all four stand clear of the beads and of each other)
      const U = Math.min(W, H * 1.8, (W * 0.862 - Tl - 36) / 0.774), base = H * 0.885;
      const bead = U * 0.032;
      dots.forEach((t, i) => { t.L = round(Tl + bead * 0.7 + i * bead * 1.32, base - i * i * 1.2, i ? bead : bead * 1.4); });
      const c = [[0.37, 0.8, 0.15], [0.532, 0.735, 0.12], [0.672, 0.635, 0.112], [0.862, 0.33, 0.24]];
      const left = Math.max(W * c[0][0] - U * c[0][2] / 2, Tl + bead * 7 + 36);
      const gap = (W * c[3][0] + U * c[3][2] / 2 - left - U * c.reduce((s, v) => s + v[2], 0)) / 3;
      stops.forEach((t, i) => {
        // the last one is a landscape: it may grow to the left, over the smaller ones that stand lower
        const end = i === 3, wd = U * (end ? 0.345 : c[i][2]), h = wd / t.ar;
        const y = i === 0 ? Math.max(H * c[i][1], Tb + 16 + h / 2) : end ? Math.max(H * 0.27, top + h / 2) : H * c[i][1];
        const x = left + c.slice(0, i).reduce((s, v) => s + v[2] * U + gap, 0) + (end ? U * c[3][2] - wd / 2 : wd / 2);
        t.L = card(x, Math.min(y, H - LAB - 10 - h / 2), wd, t.ar, 14);
      });
      // (the line comes up under the left of the last photograph, clear of the word below its middle)
      const e = { x: stops[3].L.x + stops[3].L.w * 0.35, y: mid(stops[3].L).y };
      pts = [{ x: -40, y: base + 14 }, ...named.slice(0, -1).map(t => mid(t.L)), e, { x: W + 40, y: e.y - H * 0.16 }];
      // 面: the words keep their side; the rest of the window is the grid, its top row running up under the header
      const nav = 62;
      place(planes.side, X + 4, nav, W - X - 4, H - nav);
      for (const t of tiles) if (t.P.y === nav) { t.P.y = 0; t.P.h += nav; }
    } else {
      const y0 = Tb + (W < 640 ? 14 : 24), h = H - y0, m = W < 640 ? 14 : 34;
      const D = Math.min(W * (W < 370 ? 0.4 : 0.54), h * 0.6), u = Math.min(W, h * 1.05);
      const spots = [[0.5, W < 370 ? 0.55 : 0.47, D], [0.17, 0.17, u * 0.25], [0.85, 0.19, u * 0.21], [0.86, 0.74, u * 0.24], [0.14, 0.76, u * 0.2]];
      dots.forEach((t, i) => { const [x, y, d] = spots[i]; t.D = round(clamp(W * x, m + d / 2, W - m - d / 2), clamp(y0 + h * y, y0 + d / 2, H - d / 2 - 26), d); });
      const bead = u * 0.07;
      dots.forEach((t, i) => { t.L = round(m + bead * 0.7 + i * bead * 1.36, y0 + h * 0.93 - i * 1.5, i ? bead : bead * 1.3); });
      const c = [[0.77, 0.8, 0.34], [0.22, 0.65, 0.24], [0.78, W < 370 ? 0.37 : 0.44, 0.21], [0.33, 0.2, 0.54]], k = W < 640 ? 1 : 0.84;
      stops.forEach((t, i) => {
        const wd = u * c[i][2] * k, hh = wd / t.ar;
        t.L = card(clamp(W * c[i][0], m + wd / 2, W - m - wd / 2), Math.min(Math.max(y0 + h * c[i][1], y0 + hh / 2), H - LAB - hh / 2), wd, t.ar, 10);
      });
      const e = mid(stops[3].L);
      pts = [{ x: -30, y: y0 + h * 0.96 }, ...named.map(t => mid(t.L)), { x: W * 0.86, y: y0 + h * 0.06 }, { x: W + 30, y: y0 - 6 }];
      place(planes.phone, 0, y0, W, h);
    }
    line = curve(pts);
    wide = labels.map(l => l.offsetWidth / 2 + 8);
    last = -1; frame();
  }

  function progress() {
    const r = sec.getBoundingClientRect(), run = r.height - innerHeight;
    return run > 0 ? clamp(-r.top / run) : 0;
  }

  let idle = 0;
  function frame() {
    const p = progress();
    if (p === last) return;
    last = p;
    stage.classList.add('is-moving'); clearTimeout(idle); idle = setTimeout(() => stage.classList.remove('is-moving'), 160);
    // hold the points; draw the line; hold it; open the surface; hold it
    const r1 = clamp((p - 0.08) / 0.36), r2 = clamp((p - 0.58) / 0.32);
    const step = p < 0.22 ? 0 : p < 0.70 ? 1 : 2;
    if (W && H && line) {
      // how far the line is drawn: to the last bead as the points settle, then on through the photographs
      const n = dots.length, bead = line.at[n];
      const head = lerp(0, bead, ease(clamp((r1 - 0.12) / 0.3))) + (line.len - bead) * clamp((r1 - 0.38) / 0.58);
      const t2 = ease(clamp(r2 / 0.62)), gone = clamp(r2 * 5);
      path.style.strokeDashoffset = (line.len - head).toFixed(1);
      thread.style.opacity = (1 - gone).toFixed(3);
      const put = (t, R, o) => {
        const s = t.el.style;
        s.width = R.w.toFixed(2) + 'px'; s.height = R.h.toFixed(2) + 'px';
        s.transform = `translate3d(${R.x.toFixed(2)}px,${R.y.toFixed(2)}px,0)`;
        s.borderRadius = Math.max(0, R.r).toFixed(1) + 'px'; s.opacity = o.toFixed(3);
      };
      // a word under its photograph
      const word = (i, R, o) => { const l = labels[i].style; l.transform = `translate3d(${clamp(R.x + R.w / 2, wide[i], W - wide[i]).toFixed(1)}px,${(R.y + R.h + 8).toFixed(1)}px,0) translateX(-50%)`; l.opacity = o.toFixed(3); };
      dots.forEach((t, i) => {
        // to the line: it shrinks first and travels after, so it never crosses the words at its full size.
        // To the surface: it closes to a point on the line and opens again in its own place
        const q = clamp((r1 / 0.42 - i * 0.05) / 0.8), D = mid(t.D), L = mid(t.L), m = ease(clamp((q - 0.12) / 0.88)), d = lerp(t.D.w, t.L.w, out(q));
        const a = round(lerp(D.x, L.x, m), lerp(D.y, L.y, m), d);
        word(i, a, 1 - clamp(r1 * 9));
        const off = clamp(r2 / 0.16), on = t.P ? clamp((r2 - 0.16 - i * 0.04) / 0.42) : 0;
        if (!on) put(t, off ? round(L.x, L.y, lerp(t.L.w, 6, off)) : a, 1 - clamp(off * 4 - 3));
        else { const c = mid(t.P); put(t, mix(round(c.x, c.y, 10), t.P, ease(on)), clamp(on * 6)); }
      });
      stops.forEach((t, i) => {
        // it opens from a point when the line's head arrives
        const a = clamp((head - line.at[n + 1 + i] + 30) / (line.len * 0.13)), c = mid(t.L);
        const b = mix(round(c.x, c.y, 10), t.L, out(a));
        put(t, t.P ? mix(b, t.P, t2) : b, t.P ? clamp(a * 6) : clamp(a * 6) * (1 - clamp(r2 * 3)));
        word(n + i, t.L, clamp(a * 3 - 2) * (1 - gone));
      });
      rest.forEach((t, i) => {
        if (!t.P) { t.el.style.opacity = 0; return; }
        const a = clamp((r2 - 0.3 - i / rest.length * 0.32) / 0.34), c = mid(t.P);
        put(t, mix(round(c.x, c.y, 10), t.P, ease(a)), clamp(a * 6));
      });
    }
    sec.style.setProperty('--gp', p.toFixed(4));
    if (sec.dataset.step !== String(step)) {
      sec.dataset.step = step;
      steps.forEach((el, i) => el.classList.toggle('is-on', i === step));
    }
  }

  let raf = 0;
  const tick = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; frame(); }); };
  addEventListener('scroll', tick, { passive: true });
  const ro = new ResizeObserver(() => layout());
  ro.observe(pin); ro.observe(text);

  // a step's words take the reader to where it holds
  steps.forEach((el, i) => el.addEventListener('click', e => {
    if (e.target.closest('a')) return;
    const r = sec.getBoundingClientRect();
    scrollTo({ top: scrollY + r.top + HOLD[i] * (r.height - innerHeight), behavior: 'smooth' });
  }));

  sec.classList.add('is-ready');
  layout();
}
