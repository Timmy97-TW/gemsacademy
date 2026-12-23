// 把 render.mjs 算好的 PNG 收成網站用的圖：地面陰影往外化進純白（只動接近灰白的像素，不動物件），縮成 440px webp。
// node tools/subject-render/pack.mjs <PNG 資料夾>
import fs from 'node:fs'; import sharp from 'sharp';
const dir = process.argv[2], out = new URL('../../src/brand/subjects/', import.meta.url).pathname, st = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
fs.mkdirSync(out, { recursive: true });
await Promise.all(fs.readdirSync(dir).filter(f => f.endsWith('.png')).map(async f => {
  const { data: d, info: { width: W, height: H, channels: C } } = await sharp(`${dir}/${f}`).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = (y * W + x) * C, lo = Math.min(d[i], d[i + 1], d[i + 2]), hi = Math.max(d[i], d[i + 1], d[i + 2]);
    const floor = st(165, 200, lo) * (1 - st(16, 34, hi - lo)), far = Math.hypot(x / W * 2 - 1, (y / H * 2 - 1) * 1.02), m = floor * Math.max(st(.55, .96, far), st(.62, .93, Math.max(Math.abs(x / W * 2 - 1), Math.abs(y / H * 2 - 1))), st(243, 250, lo));
    for (let c = 0; c < 3; c++) d[i + c] += (255 - d[i + c]) * m;
  }
  await sharp(d, { raw: { width: W, height: H, channels: C } }).resize(440, 440, { kernel: 'lanczos3' }).webp({ quality: 86, effort: 6 }).toFile(out + f.replace('.png', '.webp'));
}));
