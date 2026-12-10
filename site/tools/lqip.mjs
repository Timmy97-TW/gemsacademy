// Adds a tiny blurred preview (a 20px-wide WebP as a data URI, ~250 bytes) to every photograph in
// src/img/manifest.json. The page draws it behind the <img>, so a frame is never empty while the
// real file is still on its way (a slow phone line). Run after images.mjs / compose.mjs:
//   node tools/lqip.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'src', 'img');
const file = path.join(dir, 'manifest.json');
const manifest = JSON.parse(fs.readFileSync(file, 'utf8'));
let bytes = 0;
for (const [slug, m] of Object.entries(manifest)) {
  const src = path.join(dir, `${slug}-${m.widths[0]}.webp`);
  if (!fs.existsSync(src)) continue; // a clone holds only the photographs the pages use (dist/img); the others keep the preview they have
  const buf = await sharp(src).resize({ width: 20 }).blur(1.2).webp({ quality: 35, effort: 6 }).toBuffer();
  m.lqip = `data:image/webp;base64,${buf.toString('base64')}`;
  bytes += m.lqip.length;
}
fs.writeFileSync(file, JSON.stringify(manifest, null, 1));
console.log(`lqip: ${Object.keys(manifest).length} previews, ${bytes} bytes in all`);
