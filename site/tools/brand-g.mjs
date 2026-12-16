// 第五十四批（w3）：徽章裡的 G。網站的 Source Serif 4 不下載字型檔，所以照網頁實際載入的 webfont 描成 path：
// 1. 用本機的 Chrome headless 開一頁只有一個大 G 的網頁（字型和網站一樣從 Google Fonts 載入），截圖；
// 2. 把截圖二值化，沿著 G 的外框走一圈（Moore neighbour tracing），再用 Douglas–Peucker 簡化；
// 3. 寫進 src/lib/brand-g.json：path 的座標以 G 的外框為準，高 100。
// 徽章（src/lib/brand.mjs）、SVG favicon、PNG favicon 都用這一條 path，16–32px 也不會因為字型還沒載入而跳動。
// 執行：node tools/brand-g.mjs（要網路，第一次會從 Google Fonts 抓字型；跑完不留暫存檔）
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const WGHT = 560, OPSZ = 20, SIZE = 900; // 小尺寸用：稍重一點、光學尺寸偏內文，16px 仍清楚
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'brand-g-'));
try {
  const page = path.join(tmp, 'g.html'), shot = path.join(tmp, 'g.png');
  fs.writeFileSync(page, `<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Source+Serif+4:opsz,wght@8..60,400..700&text=G&display=block" rel="stylesheet">
<style>html,body{margin:0;background:#fff}span{position:absolute;left:80px;top:40px;font:${WGHT} ${SIZE}px/1 'Source Serif 4';font-variation-settings:'opsz' ${OPSZ};color:#000}</style>
</head><body><span>G</span></body></html>`);
  execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-first-run', `--user-data-dir=${path.join(tmp, 'p')}`,
    '--force-device-scale-factor=1', '--window-size=1100,1100', '--virtual-time-budget=8000', `--screenshot=${shot}`, `file://${page}`], { stdio: 'ignore' });
  const { data, info } = await sharp(shot).greyscale().raw().toBuffer({ resolveWithObject: true });
  const W = info.width, H = info.height, on = (x, y) => x >= 0 && y >= 0 && x < W && y < H && data[y * W + x] < 128;
  // 外框起點：由上往下、由左往右第一個黑點
  let sx = -1, sy = -1;
  outer: for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (on(x, y)) { sx = x; sy = y; break outer; }
  if (sx < 0) throw new Error('截圖裡沒有 G：字型可能沒有載入');
  // Moore neighbour tracing（順時針），以回到起點且方向相同為止
  const D = [[-1, 0], [-1, -1], [0, -1], [1, -1], [1, 0], [1, 1], [0, 1], [-1, 1]];
  const pts = [[sx, sy]]; let cx = sx, cy = sy, dir = 0, guard = 0;
  do {
    let found = false;
    for (let k = 0; k < 8; k++) {
      const d = (dir + k) % 8, nx = cx + D[d][0], ny = cy + D[d][1];
      if (on(nx, ny)) { cx = nx; cy = ny; dir = (d + 6) % 8; pts.push([cx, cy]); found = true; break; }
    }
    if (!found) break;
  } while (!(cx === sx && cy === sy) && ++guard < 200000);
  // Douglas–Peucker
  const rdp = (a, eps) => {
    if (a.length < 3) return a;
    const [x1, y1] = a[0], [x2, y2] = a[a.length - 1], L = Math.hypot(x2 - x1, y2 - y1) || 1;
    let iMax = 0, dMax = 0;
    for (let i = 1; i < a.length - 1; i++) { const d = Math.abs((y2 - y1) * a[i][0] - (x2 - x1) * a[i][1] + x2 * y1 - y2 * x1) / L; if (d > dMax) { dMax = d; iMax = i; } }
    return dMax > eps ? [...rdp(a.slice(0, iMax + 1), eps).slice(0, -1), ...rdp(a.slice(iMax), eps)] : [a[0], a[a.length - 1]];
  };
  const half = Math.floor(pts.length / 2);
  const simple = [...rdp(pts.slice(0, half + 1), 0.9).slice(0, -1), ...rdp(pts.slice(half), 0.9)];
  const xs = simple.map(p => p[0]), ys = simple.map(p => p[1]);
  const x0 = Math.min(...xs), y0 = Math.min(...ys), h = Math.max(...ys) - y0 + 1, w = Math.max(...xs) - x0 + 1, k = 100 / h;
  const r = n => +n.toFixed(2);
  const d = 'M' + simple.map(([x, y]) => `${r((x - x0 + 0.5) * k)} ${r((y - y0 + 0.5) * k)}`).join('L') + 'Z';
  const out = { font: `Source Serif 4, wght ${WGHT}, opsz ${OPSZ}`, traced: new Date().toISOString().slice(0, 10), w: r(w * k), h: 100, points: simple.length, d };
  fs.writeFileSync(path.join(root, 'src/lib/brand-g.json'), JSON.stringify(out, null, 1) + '\n');
  console.log('G traced:', pts.length, 'boundary pixels →', simple.length, 'points; box', r(w * k), '× 100');
} finally { fs.rmSync(tmp, { recursive: true, force: true }); }
