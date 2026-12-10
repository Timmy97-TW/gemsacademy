// 點・線・面 (#portfolio): one stage of photographs moved by the page's scroll through three arrangements.
//   點  one dated photograph, large, with its date on a single point under it
//   線  the four other dates of the same study join it, above and below a line drawn out from its point
//   面  the row's photographs settle in date order among the year's others, rows of one height edge to edge,
//       and the line stays threaded through its five photographs
// Every arrangement keeps each photograph's own shape (no crop): a tile is laid out at the largest size it ever
// takes and only ever scaled down, so it stays sharp. The section is pinned for its length (CSS, .is-live), and
// the inline script in home.mjs adds .is-live only where motion is welcome; without it the stills show instead.
const sec = document.querySelector('[data-growth].is-live');
if (sec) init(sec);

function init(sec) {
  const stage = sec.querySelector('.gr__stage');
  const tiles = [...stage.querySelectorAll('.gr__tile')].map((el, i) => ({
    el, i, ar: +el.dataset.ar, stop: el.dataset.stop == null ? -1 : +el.dataset.stop,
  }));
  const stops = tiles.filter(t => t.stop >= 0).sort((a, b) => a.stop - b.stop);
  const others = tiles.filter(t => t.stop < 0);
  const dot = stops[0];
  const labels = [...stage.querySelectorAll('.gr__label')];
  const svg = stage.querySelector('.gr__thread');
  const [halo, line] = svg.querySelectorAll('polyline');
  const marks = [...svg.querySelectorAll('circle')];
  const steps = [...sec.querySelectorAll('.gr__step')];

  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const ease = t => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const lerp = (a, b, t) => a + (b - a) * t;
  const mix = (A, B, t) => ({ x: lerp(A.x, B.x, t), y: lerp(A.y, B.y, t), w: lerp(A.w, B.w, t) });
  // a rect shrunk about its own centre (where a photograph waits before it appears)
  const shrink = (R, k) => ({ x: R.x + R.w * (1 - k) / 2, y: R.y + R.w / R.ar * (1 - k) / 2, w: R.w * k });

  // where the reading pauses (the middle of each hold), for a click on a step
  const HOLD = [0.04, 0.5, 0.97];
  let W = 0, H = 0, top = 0, gap = 8, vertical = false, dotPt = null, last = -1;

  // rows of one height, edge to edge: the sequence (in date order) cut into k rows whose ratios are as even as
  // possible; k is the most rows whose total height still fits the stage, so the photographs are as large as it allows
  function wall(list, w, h) {
    const n = list.length, ars = list.map(t => t.ar), pre = [0];
    for (const a of ars) pre.push(pre[pre.length - 1] + a);
    let best = null;
    for (let k = 1; k <= Math.min(n, 9); k++) {
      const target = pre[n] / k;
      // cost[j][i]: best cut of the first i photographs into j rows
      const cost = Array.from({ length: k + 1 }, () => new Array(n + 1).fill(Infinity));
      const cut = Array.from({ length: k + 1 }, () => new Array(n + 1).fill(0));
      cost[0][0] = 0;
      for (let j = 1; j <= k; j++) for (let i = j; i <= n; i++) for (let s = j - 1; s < i; s++) {
        const c = cost[j - 1][s] + (pre[i] - pre[s] - target) ** 2;
        if (c < cost[j][i]) { cost[j][i] = c; cut[j][i] = s; }
      }
      const rows = []; let i = n;
      for (let j = k; j > 0; j--) { const s = cut[j][i]; rows.unshift([s, i]); i = s; }
      const hs = rows.map(([s, e]) => (w - gap * (e - s - 1)) / (pre[e] - pre[s]));
      const total = hs.reduce((a, b) => a + b, 0) + gap * (k - 1);
      if (total <= h) best = { rows, hs, total }; else if (best) break;
    }
    if (!best) { // nothing fits (a very short stage): one row, scaled to the height
      const hh = (w - gap * (n - 1)) / pre[n];
      best = { rows: [[0, n]], hs: [hh], total: hh };
    }
    const out = new Map(); let y = (h - best.total) / 2;
    best.rows.forEach(([s, e], r) => {
      let x = 0; const rh = best.hs[r];
      for (let i = s; i < e; i++) { out.set(list[i], { x, y, w: rh * ars[i], ar: ars[i] }); x += rh * ars[i] + gap; }
      y += rh + gap;
    });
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
    const D = { x: (W - ds * dot.ar) / 2, y: sy + (h - half - ds) / 2, w: ds * dot.ar, ar: dot.ar };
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
        const R = stops.map((t, i) => ({ x: c0 + i * d - ws[i] / 2, y: i % 2 ? axis + half : axis - half - rh, w: ws[i], ar: t.ar, A: { x: c0 + i * d, y: axis } }));
        for (let i = 2; i < n; i++) if (R[i - 2].x + R[i - 2].w + gap * 2 > R[i].x) return null;
        return R;
      });
      R.forEach((r, i) => L.set(stops[i], r));
    } else {
      const ax = W / 2, lab = 24;
      const R = fit(20, ax - half / 2, tw => {
        const hs = stops.map(t => tw / t.ar);
        const c0 = hs[0] / 2, d = (h - lab - hs[n - 1] / 2 - c0) / (n - 1);
        const R = stops.map((t, i) => ({ x: i % 2 ? ax + half / 2 : ax - half / 2 - tw, y: sy + c0 + i * d - hs[i] / 2, w: tw, ar: t.ar, A: { x: ax, y: sy + c0 + i * d } }));
        for (let i = 2; i < n; i++) if (R[i - 2].y + hs[i - 2] + lab + gap > R[i].y) return null;
        return R;
      });
      R.forEach((r, i) => L.set(stops[i], r));
    }
    // 面: the year
    const P = wall(tiles, W, h);
    for (const v of P.values()) v.y += sy;
    // each tile is laid out at the largest size it takes, and scaled down from it
    for (const t of tiles) {
      t.L = L.get(t); t.P = P.get(t);
      t.D = t === dot ? D : t.L ? shrink(t.L, 0.4) : shrink(t.P, 0.7);
      t.base = Math.max(t.D.w, t.L ? t.L.w : 0, t.P.w);
      t.el.style.width = t.base + 'px';
      t.el.style.height = t.base / t.ar + 'px';
    }
    dotPt = { x: D.x + D.w / 2, y: D.y + D.w / D.ar + half };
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

    const pts = [];
    for (const t of tiles) {
      let R, o = 1;
      if (t === dot) R = mix(mix(t.D, t.L, t1), t.P, t2);
      else if (t.stop >= 0) {
        // the four other dates of the study, left to right, as the line reaches them
        const a = clamp((r1 - 0.4 - (t.stop - 1) * 0.13) / 0.2);
        R = mix(mix(t.D, t.L, ease(a)), t.P, t2); o = a;
      } else {
        // the year's other photographs, in date order, into the places the study's five left between them
        const j = others.indexOf(t);
        const a = clamp((r2 - 0.38 - j / N * 0.42) / 0.2);
        R = mix(t.D, t.P, ease(a)); o = a;
      }
      const k = R.w / t.base;
      const s = t.el.style;
      s.transform = `translate3d(${R.x.toFixed(2)}px,${R.y.toFixed(2)}px,0) scale(${k.toFixed(4)})`;
      s.opacity = o.toFixed(3);
      s.setProperty('--k', (1 / k).toFixed(3));
      // dates on the wall's photographs, where a photograph is wide enough to carry one
      s.setProperty('--chip', (t2 * clamp((R.w - (W < 560 ? 44 : 58)) / 20)).toFixed(3));
      if (t.stop >= 0) {
        s.setProperty('--ring', t2.toFixed(3));
        const c = { x: R.x + R.w / 2, y: R.y + R.w / t.ar / 2 };
        // its point: on the line (the dot's starts under the dot), then the photograph's own middle in the wall
        const A = t === dot ? { x: lerp(dotPt.x, t.L.A.x, t1), y: lerp(dotPt.y, t.L.A.y, t1) } : t.L.A;
        pts[t.stop] = { x: lerp(A.x, c.x, t2), y: lerp(A.y, c.y, t2), o, R };
      }
    }
    // the thread: from the dot, out through each point as it arrives
    const d = pts.map((q, i) => i === 0 ? q : { x: lerp(pts[0].x, q.x, i ? clamp(q.o * 1.4) : 1), y: lerp(pts[0].y, q.y, clamp(q.o * 1.4)), o: q.o });
    const poly = d.map(q => `${q.x.toFixed(1)},${q.y.toFixed(1)}`).join(' ');
    line.setAttribute('points', poly); halo.setAttribute('points', poly);
    halo.style.opacity = t2.toFixed(3);
    marks.forEach((m, i) => { m.setAttribute('cx', d[i].x.toFixed(1)); m.setAttribute('cy', d[i].y.toFixed(1)); m.style.opacity = i ? clamp(d[i].o * 2).toFixed(3) : 1; });
    // the dates on the line, gone once the plane is laid
    labels.forEach((l, i) => {
      // across: a photograph above the line has its date just above its point, one below just under it;
      // down: the date under its photograph, on the side nearer the line
      const R = pts[i].R, hh = R.w / stops[i].ar;
      l.style.transform = vertical
        ? `translate3d(${(i % 2 ? R.x : R.x + R.w).toFixed(1)}px,${(R.y + hh + 4).toFixed(1)}px,0) translateX(${i % 2 ? 0 : '-100%'})`
        : `translate3d(${d[i].x.toFixed(1)}px,${d[i].y.toFixed(1)}px,0) translate(-50%,${i % 2 ? '9px' : 'calc(-100% - 9px)'})`;
      l.style.opacity = (clamp(i ? d[i].o * 1.6 - 0.4 : 1) * (1 - clamp(t2 * 3))).toFixed(3);
    });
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
