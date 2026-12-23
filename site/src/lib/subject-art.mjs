// 課程頁的學科與考試小圖（2026-12-23）。自己畫的細線圖，96 格；內容用該科真的會碰到的東西，曲線和角度都是算出來的。
// 四種筆觸由 CSS 上色：l 主線、t 細線、f 淡色面、g 香檳金（每張只有一處重點）。純裝飾，旁邊都有文字。
const n = v => +v.toFixed(2);
const pt = (cx, cy, r, deg) => [n(cx + r * Math.cos(deg * Math.PI / 180)), n(cy - r * Math.sin(deg * Math.PI / 180))];
const line = pts => 'M' + pts.map(p => p.join(' ')).join('L');
const curve = (f, a, b, steps = 40) => line(Array.from({ length: steps + 1 }, (_, i) => f(a + (b - a) * i / steps).map(n)));
const seg = (a, b) => `M${a.join(' ')}L${b.join(' ')}`;
const P = (c, d, x = '') => `<path class="${c}" d="${d}"${x}/>`;
const C = (c, x, y, r) => `<circle class="${c}" cx="${n(x)}" cy="${n(y)}" r="${r}"/>`;
const T = (x, y, s, t) => `<text class="tx" x="${x}" y="${y}" font-size="${s}" text-anchor="middle">${t}</text>`;

// DNA：兩股差半圈的正弦曲線，鹼基對等距
const helix = () => {
  const x = (y, s) => 48 + s * 15 * Math.sin((y - 8) / 80 * Math.PI * 3), a = curve(y => [x(y, 1), y], 8, 88, 60), b = curve(y => [x(y, -1), y], 8, 88, 60);
  const rungs = Array.from({ length: 15 }, (_, i) => 12 + i * 5.15).filter(y => Math.abs(x(y, 1) - 48) > 5);
  return `<g transform="rotate(24 48 48)">${P('f', a + 'L' + b.slice(1).split('L').reverse().join('L') + 'Z')}${rungs.map((y, i) => P(i === 5 ? 'g' : 't', seg([n(x(y, 1)), n(y)], [n(x(y, -1)), n(y)]))).join('')}${P('l', a)}${P('l', b)}</g>`;
};
// 單擺：同一條擺繩的五個位置
const pendulum = () => {
  const at = d => pt(48, 14, 58, 270 + d), bob = at(32);
  return P('l', 'M28 14H68') + P('t dash', curve(d => at(d), -32, 32)) + [-32, -16, 0, 16].map(d => `<g opacity="${n(.35 + (d + 32) / 110)}">${P('t', seg([48, 14], at(d)))}${C('t', ...at(d), 5)}</g>`).join('')
    + P('l', seg([48, 14], bob)) + C('gf', ...bob, 7) + C('l', 48, 14, 1.6);
};
// 咖啡因的結構式：四個氮是金色，兩個氧是空心圈
const caffeine = () => {
  const b = 15, cx = 40, cy = 50, h = d => pt(cx, cy, b, d);
  const C6 = h(90), C5 = h(30), C4 = h(-30), N3 = h(-90), C2 = h(-150), N1 = h(150);
  const px = C5[0] + b / 2 / Math.tan(Math.PI / 5), R = b / 2 / Math.sin(Math.PI / 5), p = d => pt(px, cy, R, d);
  const N7 = p(72), C8 = p(0), N9 = p(-72);
  const out = (a, d, l = b * .92) => [n(a[0] + l * Math.cos(d * Math.PI / 180)), n(a[1] - l * Math.sin(d * Math.PI / 180))];
  const dbl = (a, z, s = 1) => { const L = Math.hypot(z[0] - a[0], z[1] - a[1]), ox = -(z[1] - a[1]) / L * 2.8 * s, oy = (z[0] - a[0]) / L * 2.8 * s, m = (u, w, k) => u + (w - u) * k; return seg([n(m(a[0], z[0], .16) + ox), n(m(a[1], z[1], .16) + oy)], [n(m(a[0], z[0], .84) + ox), n(m(a[1], z[1], .84) + oy)]); };
  const O6 = out(C6, 90), O2 = out(C2, 210);
  return P('f', line([C6, C5, C4, N3, C2, N1]) + 'Z') + P('f', line([C5, N7, C8, N9, C4]) + 'Z')
    + P('l', line([C6, C5, C4, N3, C2, N1]) + 'Z' + line([C5, N7, C8, N9, C4]) + seg(C6, O6) + seg(C2, O2) + seg(N1, out(N1, 150)) + seg(N3, out(N3, 270)) + seg(N7, out(N7, 72)))
    + P('t', dbl(C6, O6) + dbl(C2, O2) + dbl(C5, C4, 1) + dbl(C8, N9, 1))
    + [O6, O2].map(o => C('l w', ...o, 3.4)).join('') + [N1, N3, N7, N9].map(a => C('gf', ...a, 3.2)).join('');
};
// 供給與需求：交點是均衡
const market = () => {
  const s = x => [x, 80 - 58 * Math.pow((x - 14) / 66, 1.7) - 6], d = x => [x, 22 + 54 * (1 - Math.pow(1 - (x - 22) / 62, 1.9))];
  let e = 22; while (s(e)[1] > d(e)[1]) e += .05; const E = [n(e), n(s(e)[1])];
  return P('f', `M14 ${E[1]}` + curve(d, 22, e).replace('M', 'L22 18L') + `L${E.join(' ')}Z`) + P('l', 'M14 12V84H86') + P('l', curve(s, 18, 78)) + P('l', curve(d, 22, 80)) + P('t dash', `M14 ${E[1]}H${E[0]}V84`) + C('gf', ...E, 4);
};
// 散佈圖與迴歸線
const scatter = () => {
  const d = [[24, 70], [31, 58], [37, 66], [43, 50], [50, 55], [56, 41], [63, 45], [70, 28], [77, 33]];
  const mx = d.reduce((a, p) => a + p[0], 0) / 9, my = d.reduce((a, p) => a + p[1], 0) / 9, k = d.reduce((a, p) => a + (p[0] - mx) * (p[1] - my), 0) / d.reduce((a, p) => a + (p[0] - mx) ** 2, 0), y = x => my + k * (x - mx);
  const w = x => 4.5 + ((x - mx) / 14) ** 2 * .62;
  return P('f', curve(x => [x, y(x) - w(x)], 18, 84) + 'L' + curve(x => [x, y(x) + w(x)], 84, 18).slice(1) + 'Z') + P('l', 'M14 12V84H86') + d.map(p => P('t', seg(p, [p[0], n(y(p[0]))]))).join('') + P('g', seg([18, n(y(18))], [84, n(y(84))])) + d.map(p => C('l w', ...p, 3)).join('');
};
// 葉脈
const leaf = () => {
  const half = s => `C${48 + s * 34} 30 ${48 + s * 32} 62 48 78`, o = `M48 10${half(1)}M48 10${half(-1)}`;
  const edge = (t, s) => { const u = 1 - t; return 48 + s * (3 * u * u * t * 34 + 3 * u * t * t * 32); }, ey = t => { const u = 1 - t; return u ** 3 * 10 + 3 * u * u * t * 30 + 3 * u * t * t * 62 + t ** 3 * 78; };
  const veins = [.2, .33, .46, .59, .72].map((t, i) => [1, -1].map(s => { const x = n(48 + (edge(t, s) - 48) * .9), y = n(ey(t)), y0 = n(y + 11); return `M48 ${y0}Q${n(48 + (x - 48) * .55)} ${n(y0 - 3)} ${x} ${y}`; }).join('')).join('');
  return `<g transform="rotate(32 48 48)">${P('f', `M48 10${half(1)}C${48 - 32} 62 ${48 - 34} 30 48 10Z`)}${P('t', veins)}${P('l', o)}${P('g', 'M48 18V90')}</g>`;
};
// 三稜鏡：一束光進去，五束出來
const prism = () => P('f', 'M46 18L76 72H16Z') + P('l', 'M46 18L76 72H16Z') + P('l', 'M4 58L31 45') + [0, 1, 2, 3, 4].map(i => P(i === 2 ? 'g' : 't', `M31 45L${n(60.2 + i * 1.6)} ${n(43.6 + i * 2.9)}L94 ${n(47 + i * 6.2)}`)).join('');
// 單位圓：角度、正弦與餘弦
const circle = () => { const [x, y] = pt(48, 48, 32, 40); return P('f', `M48 48L${x} ${y}V48Z`) + C('l', 48, 48, 32) + P('t', 'M8 48H88M48 8V88') + P('l', `M48 48L${x} ${y}V48`) + P('t', `M58 48A10 10 0 0 0 ${pt(48, 48, 10, 40).join(' ')}`) + C('gf', x, y, 4); };
// 考試：各自的計分方式。SAT 400–1600（每 100 分一格）、AP 1–5、IB 六個學科組加核心，滿分 45
const sat = () => { const a = i => 205 - i * 230 / 12; return P('t', curve(d => pt(48, 54, 37, d), 205, -25)) + Array.from({ length: 13 }, (_, i) => P(i === 12 ? 'g' : 'l', seg(pt(48, 54, 37, a(i)), pt(48, 54, i % 6 ? 32 : 28, a(i))))).join('') + C('gf', ...pt(48, 54, 37, -25), 4) + T(48, 61, 21, '1600'); };
const ap = () => [0, 1, 2, 3, 4].map(i => { const x = 12 + i * 15, y = 70 - i * 11; return P('f', `M${x} ${y}h12V84h-12z`) + P(i === 4 ? 'g' : 'l', `M${x} ${y}h12`) + P('t', `M${x} ${y}V84M${x + 12} ${y}V84`); }).join('') + P('l', 'M8 84H88') + T(78, 19, 17, '5');
const ib = () => Array.from({ length: 6 }, (_, i) => { const s = 90 - i * 60 - 3, e = s - 54, A = pt(48, 48, 38, s), B = pt(48, 48, 38, e), c = pt(48, 48, 22, e), D = pt(48, 48, 22, s), d = `M${A.join(' ')}A38 38 0 0 1 ${B.join(' ')}L${c.join(' ')}A22 22 0 0 0 ${D.join(' ')}Z`; return P('f', d) + P('l', d); }).join('') + C('g', 48, 48, 16) + T(48, 54, 17, '45');

const ART = {
  pipette: () => `<ellipse class="f" cx="38" cy="83" rx="28" ry="6"/>${P('l', 'M10 80v4c0 3.6 12.500 6.500 28 6.500S66 87.600 66 84v-4')}<ellipse class="l" cx="38" cy="80" rx="28" ry="6"/><g transform="rotate(30 48 40)">${P('f', 'M42 18h12v24l-3 8h-6l-3-8z')}${P('l', 'M45 6h6M48 6v7M44 13h8v5h-8zM42 18h12v24l-3 8h-6l-3-8zM54 22c5 0 7 2 7 5')}${P('t', 'M45 24h6v9h-6zM45 27h6M45 30h6')}${P('l', 'M45.500 50l1.600 20h1.800L50.500 50')}</g>${P('gf', 'M32.800 70c1.900 2.800 2.900 4.300 2.900 5.700a2.900 2.900 0 0 1-5.800 0c0-1.400 1-2.900 2.900-5.700z')}`,
  microscope: () => `${P('f', 'M20 84c0-4 3-6 7-6h42c4 0 7 2 7 6z')}${P('l', 'M20 84c0-4 3-6 7-6h42c4 0 7 2 7 6zM57 27c14 4 21 14 21 26 0 10-5 19-13 25M54 36c9 3 14 9 14 17 0 5-2 9-5 12')}${P('l', 'M24 65h40M30 65v3.500h22V65')}${P('g', 'M32 62.500h14')}<g transform="rotate(24 48 32)">${P('f', 'M42 16h12v26H42z')}${P('l', 'M43 8h10v5H43zM45 13v3M51 13v3M42 16h12v26H42zM44.500 42h7l-1 7h-5z')}${P('t', 'M42 22h12M42 36h12')}</g>${C('l', 71, 60, 4)}`,
  notebook: () => `${P('f', 'M28 12h46v72H28z')}${P('l', 'M24 12h46a4 4 0 0 1 4 4v64a4 4 0 0 1-4 4H24a4 4 0 0 1-4-4V16a4 4 0 0 1 4-4zM30 12v72')}${P('t', 'M37 24h28M37 31h20M37 64h28M37 71h16')}${P('t', 'M38 38v18h27')}${P('g', 'M40 53c7 0 7-11 13-11 4 0 5-3 11-3')}${P('l', 'M16 24h8M16 40h8M16 56h8M16 72h8')}`,
  helix, pendulum, caffeine, market, scatter, sat, ap, ib, leaf, prism, circle,
  flask: () => { const s = y => 9 + (y - 34) / 44 * 21; return P('f', `M${n(48 - s(58))} 58H${n(48 + s(58))}L78 78c2 4 0 7-4 7H22c-4 0-6-3-4-7z`) + P('l', 'M39 10h18M41 10v24L18 78c-2 4 0 7 4 7h52c4 0 6-3 4-7L55 34V10') + P('l', `M${n(48 - s(58) + 1.500)} 58H${n(48 + s(58) - 1.500)}`) + P('t', 'M55 42h-5M58.500 49h-6') + C('t', 40, 70, 3) + C('t', 54, 74, 2) + C('gf', 49, 65, 2.600); },
  letters: () => P('t', 'M8 24H88M8 42H88') + P('g', 'M8 70H88') + `<text class="tx" x="48" y="70" font-size="62" text-anchor="middle">Aa</text>`,
};
export const art = k => `<svg class="s-art" viewBox="0 0 96 96" aria-hidden="true" focusable="false">${ART[k]()}</svg>`;
