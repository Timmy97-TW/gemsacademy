// Resize the selected client photographs into web sizes (WebP srcset + JPEG fallback).
// Strips all metadata (EXIF/GPS). Source list: tools/photos.json. Output: src/img + src/img/manifest.json
import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const list = JSON.parse(await fs.readFile(path.join(root, 'tools/photos.json'), 'utf8'));
const out = path.join(root, 'src/img');
// photos.json was written on one machine (/Users/timmy/Documents/GEMS Website/Photos/…). On another, set GEMS_PHOTOS to
// the folder that holds GoodPics and the photo pool, or the default below is tried; a relative src is under site/.
import fssync from 'node:fs';
import os from 'node:os';
const HOME_PHOTOS = (process.env.GEMS_PHOTOS || path.join(os.homedir(), 'Documents/01 iGEM & GEMS/GEMS')) + '/';
function at(src) { if (!path.isAbsolute(src)) return path.join(root, src); return fssync.existsSync(src) ? src : src.replace('/Users/timmy/Documents/GEMS Website/Photos/', HOME_PHOTOS); }
await fs.mkdir(out, { recursive: true });
const WIDTHS = [480, 800, 1200, 1600, 2000];
const only = process.argv.slice(2);
let manifest = {};
try { manifest = JSON.parse(await fs.readFile(path.join(out, 'manifest.json'), 'utf8')); } catch {}
// "soften": [[x0, y0, x1, y1], ...] in photos.json (fractions of the upright picture) blurs those boxes
// before anything is resized: a block of students' names on a poster, a name badge, a screen.
// An optional fifth number scales how strong the blur is (1 by default; 0.35 leaves a face only lightly softened).
// "crop": [x0, y0, x1, y1] (fractions of the upright picture) keeps only that part: a closer cut of a photograph
// that is already in the set, for a frame too small to show the whole of it.
async function softened(src, boxes, crop) {
  let up = await sharp(src, { failOn: 'none' }).rotate().toBuffer({ resolveWithObject: true });
  if (crop) {
    const { width: W, height: H } = up.info, [x0, y0, x1, y1] = crop;
    up = await sharp(up.data).extract({ left: Math.round(x0 * W), top: Math.round(y0 * H), width: Math.round((x1 - x0) * W), height: Math.round((y1 - y0) * H) }).toBuffer({ resolveWithObject: true });
  }
  if (!boxes?.length) return sharp(up.data);
  const { width: W, height: H } = up.info;
  const patches = [];
  for (const [x0, y0, x1, y1, k = 1] of boxes) {
    const left = Math.round(x0 * W), top = Math.round(y0 * H), width = Math.round((x1 - x0) * W), height = Math.round((y1 - y0) * H);
    const f = Math.max(3, Math.round(height * 0.06)); // feathered edge
    const mask = Buffer.from(`<svg width="${width}" height="${height}"><defs><filter id="f" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="${f / 2}"/></filter></defs><rect x="${f}" y="${f}" width="${width - 2 * f}" height="${height - 2 * f}" rx="${f}" fill="#fff" filter="url(#f)"/></svg>`);
    const patch = await sharp(up.data).extract({ left, top, width, height }).blur(Math.max(3, height * 0.11 * k)).ensureAlpha()
      .composite([{ input: mask, blend: 'dest-in' }]).png().toBuffer();
    patches.push({ input: patch, left, top });
  }
  return sharp(await sharp(up.data).composite(patches).toBuffer());
}
for (const [slug, { src, desc, soften, crop, max, full }] of Object.entries(list)) {
  if (only.length && !only.includes(slug)) continue;
  const base = await softened(at(src), soften, crop);
  const meta = await base.clone().toBuffer({ resolveWithObject: true }).then(r => r.info);
  // "max": the widest file published (a page of handwriting is shown, not handed over to be read)
  const widths = WIDTHS.filter(w => w <= meta.width && (!max || w <= max));
  // "full": true adds the photograph's own width as the last step, for one that ends between two steps (1062px: 480, 800, 1062)
  if (!widths.length || full && meta.width > widths.at(-1) && (!max || meta.width <= max)) widths.push(meta.width);
  for (const w of widths) {
    const r = base.clone().resize({ width: w, withoutEnlargement: true });
    await r.clone().webp({ quality: 78, effort: 5 }).toFile(path.join(out, `${slug}-${w}.webp`));
    if (w === Math.min(1200, widths[widths.length - 1]) || w === widths[widths.length - 1] && widths[widths.length - 1] < 1200)
      await r.clone().jpeg({ quality: 80, mozjpeg: true }).toFile(path.join(out, `${slug}-${w}.jpg`));
  }
  const fallback = widths.includes(1200) ? 1200 : widths[widths.length - 1];
  const stats = await sharp(path.join(out, `${slug}-${widths[0]}.webp`)).stats();
  const d = stats.dominant;
  manifest[slug] = { w: meta.width, h: meta.height, widths, fallback, color: `rgb(${d.r},${d.g},${d.b})` };
  console.log(slug, meta.width + 'x' + meta.height, widths.join(','));
}
await fs.writeFile(path.join(out, 'manifest.json'), JSON.stringify(manifest, null, 1));
