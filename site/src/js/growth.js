// 點・線・面 (#portfolio): one stage of photographs moved by the page's scroll through three arrangements.
//   點  one dated photograph, large, with its date on a single point under it
//   線  the four other dates of the same study join it, above and below a line drawn out from its point
//   面  the row's photographs settle in date order among the year's others on a wall: rows and columns pieced
//       from the photographs' own shapes (the stage's data-wall, data-wallm on a phone), two lead photographs the
//       largest. The line lets go; each of its five photographs keeps its point, in its corner. Only the two leads
//       carry words (a month and what it is).
// Every arrangement shows each photograph's own shape: nothing is cut (2026-12-11; the wall used to be a regular
// grid that cut them to its cells). A tile's box is set in px each frame rather than scaled. The section is pinned for its length (CSS, .is-live), and
// the inline script in home.mjs adds .is-live only where motion is welcome; without it the stills show instead.
const sec = document.querySelector('[data-growth].is-live');
if (sec) init(sec);

// 申請表：進到畫面時年級依序勾上（只有允許動態時；沒有這段程式也看得到勾好的樣子）
const sheet = document.querySelector('[data-appf]');
if (sheet && !matchMedia('(prefers-reduced-motion: reduce)').matches && sheet.getBoundingClientRect().top > innerHeight) {
  sheet.classList.add('is-wait');
  const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { sheet.classList.remove('is-wait'); io.disconnect(); } }, { threshold: 0.35 });
  io.observe(sheet);
}

function init(sec) {
  const stage = sec.querySelector('.gr__stage');
  const tiles = [...stage.querySelectorAll('.gr__tile')].map((el, i) => ({
    el, i, ar: +el.dataset.ar, stop: el.dataset.stop == null ? -1 : +el.dataset.stop,
    at: el.dataset.at ? el.dataset.at.split(',').map(Number) : null, atm: el.dataset.atm ? el.dataset.atm.split(',').map(Number) : null,
    cap: !!el.querySelector('.gr__chip'),
  }));
  const stops = tiles.filter(t => t.stop >= 0).sort((a, b) => a.stop - b.stop);
  const others = tiles.filter(t => t.stop < 0);
  const dot = stops[0];
  const labels = [...stage.querySelectorAll('.gr__label')];
  const svg = stage.querySelector('.gr__thread');
  const line = svg.querySelector('polyline');
  const marks = [...svg.querySelectorAll('circle')];
  const steps = [...sec.querySelectorAll('.gr__step')];

  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const ease = t => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const lerp = (a, b, t) => a + (b - a) * t;
  const mix = (A, B, t) => ({ x: lerp(A.x, B.x, t), y: lerp(A.y, B.y, t), w: lerp(A.w, B.w, t), h: lerp(A.h, B.h, t) });
  // a rect shrunk about its own centre (where a photograph waits before it appears)
  const shrink = (R, k) => ({ x: R.x + R.w * (1 - k) / 2, y: R.y + R.h * (1 - k) / 2, w: R.w * k, h: R.h * k });

  // where the reading pauses (the middle of each hold), for a click on a step
  const HOLD = [0.04, 0.5, 0.97];
  let W = 0, H = 0, top = 0, gap = 8, vertical = false, dotPt = null, last = -1, pin = 16;

  // the wall of the year: a tree of rows ('H', one height, widths by shape) and columns ('V', one width, heights by
  // shape) with the photographs as leaves (their index). A node's width is a × its height + b (b: the gaps inside).
  // The same reckoning builds the still in home.mjs (wallLayout). The wall keeps the box the old grid took (4 × 4
  // cells, 3 × 5 on a phone, each cell no taller than 0.86 of its width): too tall for it, the whole wall is scaled
  // down, its right edge where the grid's was (a phone: centred).
  const trees = { wall: JSON.parse(stage.dataset.wall), wallm: JSON.parse(stage.dataset.wallm) };
  function measure(n) {
    if (!Array.isArray(n)) return { a: tiles[n].ar, b: 0 };
    const k = n.slice(1).map(measure);
    if (n[0] === 'H') return { a: k.reduce((s, c) => s + c.a, 0), b: k.reduce((s, c) => s + c.b, 0) + (k.length - 1) * gap };
    const a = 1 / k.reduce((s, c) => s + 1 / c.a, 0);
    return { a, b: a * (k.reduce((s, c) => s + c.b / c.a, 0) - (k.length - 1) * gap) };
  }
  function place(n, x, y, w, h, out) {
    if (!Array.isArray(n)) { out.set(tiles[n], { x, y, w, h }); return; }
    for (const c of n.slice(1)) {
      const m = measure(c);
      if (n[0] === 'H') { const cw = m.a * h + m.b; place(c, x, y, cw, h, out); x += cw + gap; }
      else { const ch = (w - m.b) / m.a; place(c, x, y, w, ch, out); y += ch + gap; }
    }
  }
  function wall(w, h, y0) {
    const phone = w < 560, cols = phone ? 3 : 4, rows = phone ? 5 : 4;
    const cw = (w - gap * (cols - 1)) / cols;
    const boxH = rows * Math.min((h - gap * (rows - 1)) / rows, cw * 0.86) + (rows - 1) * gap;
    const tree = phone ? trees.wallm : trees.wall, m = measure(tree);
    let ww = w, wh = (ww - m.b) / m.a;
    if (wh > boxH) { wh = boxH; ww = m.a * wh + m.b; }
    const out = new Map();
    place(tree, phone ? (w - ww) / 2 : w - ww, y0, ww, wh, out);
    return out;
  }

  function layout() {
    const r = stage.getBoundingClientRect();
    W = r.width; H = r.height;
    if (!W || !H) return;
    gap = W < 560 ? 5 : 8;
    top = stage.querySelector('.gr__legend').offsetHeight + (W < 560 ? 10 : 18);
    const h = H - top;
    const sy = top;
    const half = W < 560 ? 26 : 34; // between a photograph and the line: room for its date
    // 點: the one photograph, large, with its point under it
    const ds = Math.min(W * (W < 560 ? 0.84 : 0.62) / dot.ar, (h - half) * 0.84);
    const D = { x: (W - ds * dot.ar) / 2, y: sy + (h - half - ds) / 2, w: ds * dot.ar, h: ds };
    // 線: a timeline with the study's five dates evenly spaced on it, the photographs on either side of it in
    // turn, so each can be as large as two tiers allow (the largest size at which no two on one side meet).
    // A wide stage runs it across, the photographs above and below; a tall one (a phone) runs it down, the
    // photographs left and right, each with its date under it.
    vertical = h > W * 1.15;
    const L = new Map(), n = stops.length;
    const fit = (lo, hi, make) => { lo = Math.min(lo, hi); for (let it = 0; it < 24; it++) { const m = (lo + hi) / 2; if (make(m)) lo = m; else hi = m; } return make(lo); };
    if (!vertical) {
      const axis = sy + h / 2;
      const R = fit(20, (h - 2 * half) / 2, rh => {
        const ws = stops.map(t => rh * t.ar);
        const c0 = ws[0] / 2, d = (W - ws[n - 1] / 2 - c0) / (n - 1);
        const R = stops.map((t, i) => ({ x: c0 + i * d - ws[i] / 2, y: i % 2 ? axis + half : axis - half - rh, w: ws[i], h: rh, A: { x: c0 + i * d, y: axis } }));
        for (let i = 2; i < n; i++) if (R[i - 2].x + R[i - 2].w + gap * 2 > R[i].x) return null;
        return R;
      });
      R.forEach((r, i) => L.set(stops[i], r));
    } else {
      const ax = W / 2, lab = 24;
      const R = fit(20, ax - half / 2, tw => {
        const hs = stops.map(t => tw / t.ar);
        const c0 = hs[0] / 2, d = (h - lab - hs[n - 1] / 2 - c0) / (n - 1);
        const R = stops.map((t, i) => ({ x: i % 2 ? ax + half / 2 : ax - half / 2 - tw, y: sy + c0 + i * d - hs[i] / 2, w: tw, h: hs[i], A: { x: ax, y: sy + c0 + i * d } }));
        for (let i = 2; i < n; i++) if (R[i - 2].y + hs[i - 2] + lab + gap > R[i].y) return null;
        return R;
      });
      R.forEach((r, i) => L.set(stops[i], r));
    }
    // 面: the year
    const P = wall(W, h, sy);
    pin = W < 560 ? 12 : 16;
    for (const t of tiles) {
      t.L = L.get(t); t.P = P.get(t);
      // where a photograph waits before it appears: its own place, smaller
      t.D = t === dot ? D : t.L ? shrink(t.L, 0.4) : t.P ? shrink(t.P, 0.7) : null;
    }
    dotPt = { x: D.x + D.w / 2, y: D.y + D.h + half };
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    last = -1; frame();
  }

  function progress() {
    const r = sec.getBoundingClientRect();
    const run = r.height - innerHeight;
    return run > 0 ? clamp(-r.top / run) : 0;
  }

  let idle = 0;
  function frame() {
    const p = progress();
    if (p === last) return;
    last = p;
    stage.classList.add('is-moving'); clearTimeout(idle); idle = setTimeout(() => stage.classList.remove('is-moving'), 160);
    // hold the dot, draw the line, hold it, lay the plane, hold it. Each move is in two beats, so nothing
    // arrives on top of something still moving: first what is already there takes its new place, then the
    // new photographs come in, one after another in date order.
    const r1 = clamp((p - 0.08) / 0.32), r2 = clamp((p - 0.56) / 0.32);
    const t1 = ease(clamp(r1 / 0.45)), t2 = ease(clamp(r2 / 0.45));
    const step = p < 0.31 ? 0 : p < 0.73 ? 1 : 2;
    const n = stops.length, N = others.length;

    // 第三十三批：舞台高 0 時（195 寬的手機放大 200%，標題與三步的字就占滿一屏）layout() 不排照片，這裡也不畫，
    // 只更新下面的進度與三步。原本照樣畫，pts 是空的，讀 d[i].x 時出錯（growth.js:178，每次捲動都報一次）。
    if (W && H) {
      const pts = [];
      for (const t of tiles) {
        const s = t.el.style;
        if (!t.D) { s.opacity = 0; continue; } // no place on this screen's grid
        let R, o = 1;
        if (t === dot) R = mix(mix(t.D, t.L, t1), t.P, t2);
        else if (t.stop >= 0) {
          // the four other dates of the study, one after another, once the dot has taken its place on the line
          const a = clamp((r1 - 0.5 - (t.stop - 1) * 0.11) / 0.17);
          R = mix(mix(t.D, t.L, ease(a)), t.P, t2); o = a;
        } else {
          // the year's other photographs, in date order, once the study's five have taken their cells
          const j = others.indexOf(t);
          const a = clamp((r2 - 0.48 - j / N * 0.34) / 0.18);
          R = mix(t.D, t.P, ease(a)); o = a;
        }
        s.width = R.w.toFixed(2) + 'px'; s.height = R.h.toFixed(2) + 'px';
        s.transform = `translate3d(${R.x.toFixed(2)}px,${R.y.toFixed(2)}px,0)`;
        s.opacity = o.toFixed(3);
        // a lead photograph's words, once the wall is laid
        if (t.cap) s.setProperty('--chip', clamp((r2 - 0.86) / 0.14).toFixed(3));
        if (t.stop >= 0) {
          // its point: on the line (the dot's starts under the dot), then in the corner of its photograph on the wall
          const A = t === dot ? { x: lerp(dotPt.x, t.L.A.x, t1), y: lerp(dotPt.y, t.L.A.y, t1) } : t.L.A;
          pts[t.stop] = { x: lerp(A.x, R.x + pin, t2), y: lerp(A.y, R.y + pin, t2), o, R };
        }
      }
      // the thread: from the dot, out through each point as it arrives; it lets go as the wall is laid
      const d = pts.map((q, i) => i === 0 ? q : { x: lerp(pts[0].x, q.x, i ? clamp(q.o * 1.4) : 1), y: lerp(pts[0].y, q.y, clamp(q.o * 1.4)), o: q.o });
      line.setAttribute('points', d.map(q => `${q.x.toFixed(1)},${q.y.toFixed(1)}`).join(' '));
      line.style.opacity = (1 - clamp(t2 * 2.5)).toFixed(3);
      marks.forEach((m, i) => { m.setAttribute('cx', d[i].x.toFixed(1)); m.setAttribute('cy', d[i].y.toFixed(1)); m.style.opacity = ((i ? clamp(d[i].o * 2) : 1) * (1 - clamp(t2 * 2.5))).toFixed(3); });
      // the dates on the line: each once its photograph has arrived, all gone as soon as the line starts to move
      labels.forEach((l, i) => {
        // across: a photograph above the line has its date just above its point, one below just under it;
        // down: the date under its photograph, on the side nearer the line
        const R = pts[i].R;
        l.style.transform = vertical
          ? `translate3d(${(i % 2 ? R.x : R.x + R.w).toFixed(1)}px,${(R.y + R.h + 4).toFixed(1)}px,0) translateX(${i % 2 ? 0 : '-100%'})`
          : `translate3d(${d[i].x.toFixed(1)}px,${d[i].y.toFixed(1)}px,0) translate(-50%,${i % 2 ? '9px' : 'calc(-100% - 9px)'})`;
        l.style.opacity = ((i ? clamp(d[i].o * 4 - 3) : 1) * (1 - clamp(t2 * 5))).toFixed(3);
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
  new ResizeObserver(() => layout()).observe(stage);

  // a step's words take the reader to where it holds
  steps.forEach((el, i) => el.addEventListener('click', e => {
    if (e.target.closest('a')) return;
    const r = sec.getBoundingClientRect();
    const y = scrollY + r.top + HOLD[i] * (r.height - innerHeight);
    scrollTo({ top: y, behavior: 'smooth' });
  }));

  sec.classList.add('is-ready');
  layout();
}
