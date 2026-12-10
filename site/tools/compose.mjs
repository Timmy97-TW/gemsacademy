// Builds the "plane" picture of the portfolio section from the client's own photographs: a wall of nine on a
// 3x3 grid, edge to edge on the page's white. (The dot and the line are single photographs: a page of a lab
// notebook and a poster; an earlier version drew them as one and three tiles among grey points on a grey
// board, which read as pictures that had failed to load.) Output goes through the same sizes as images.mjs.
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

const GROUND = '#ffffff'; // --p-bg: the wall sits on the page itself, no board behind it
// [slug, sharp position] by row; the centre cell is the notebook page (the dot), the bottom row has the poster (the line)
const CELLS = [
  ['field-farmer-kneel', 'attention'], ['incubator-two-backs', 'centre'], ['bench-rig-laptop', 'centre'],
  ['notebook-bluelight', 'south'], ['seedling-plate', 'centre'], ['mentor-watch-cabinet', 'centre'],
  ['write-whiteboard', 'centre'], ['jam-cheer-backs', 'centre'], ['forum-hall', 'centre'],
];
const SETS = { 'portfolio-plane': [0, 1, 2, 3, 4, 5, 6, 7, 8] };
// two walls: 4:3 for a tablet's wide frame, square (suffix -sq) for a phone and the desktop's tall stage
const BOARDS = [{ suffix: '', W: 1600, H: 1200, GAP: 14, R: 14, widths: [480, 800, 1200, 1600] }, { suffix: '-sq', W: 1200, H: 1200, GAP: 12, R: 14, widths: [480, 800, 1200] }];

let manifest = JSON.parse(await fs.readFile(path.join(out, 'manifest.json'), 'utf8'));
for (const { suffix, W, H, GAP, R, widths } of BOARDS) {
  const cw = Math.round((W - 2 * GAP) / 3), ch = Math.round((H - 2 * GAP) / 3);
  const mask = Buffer.from(`<svg width="${cw}" height="${ch}"><rect width="${cw}" height="${ch}" rx="${R}" ry="${R}"/></svg>`);
  const tiles = await Promise.all(CELLS.map(async ([slug, position]) => {
    const { src, crop } = list[slug] || {}; if (!src) throw new Error('unknown slug ' + slug);
    const pos = position === 'attention' ? sharp.strategy.attention : position;
    // an original that is not on this machine: its widest prepared file stands in (a tile is a third of the wall)
    const file = fssync.existsSync(at(src)) ? at(src) : path.join(out, `${slug}-${manifest[slug].widths.at(-1)}.webp`);
    let up = await sharp(file, { failOn: 'none' }).rotate().toBuffer({ resolveWithObject: true });
    if (crop) { const { width: w, height: h } = up.info, [x0, y0, x1, y1] = crop; up = await sharp(up.data).extract({ left: Math.round(x0 * w), top: Math.round(y0 * h), width: Math.round((x1 - x0) * w), height: Math.round((y1 - y0) * h) }).toBuffer({ resolveWithObject: true }); }
    return sharp(up.data).resize(cw, ch, { fit: 'cover', position: pos })
      .composite([{ input: mask, blend: 'dest-in' }]).png().toBuffer();
  }));
  for (const [name0, cells] of Object.entries(SETS)) {
    const name = name0 + suffix;
    const base = await sharp({ create: { width: W, height: H, channels: 3, background: GROUND } })
      .composite(cells.map(i => ({ input: tiles[i], left: (i % 3) * (cw + GAP), top: Math.floor(i / 3) * (ch + GAP) })))
      .png().toBuffer();
    for (const w of widths) {
      await sharp(base).resize({ width: w }).webp({ quality: 80, effort: 5 }).toFile(path.join(out, `${name}-${w}.webp`));
      if (w === 1200) await sharp(base).resize({ width: w }).jpeg({ quality: 82, mozjpeg: true }).toFile(path.join(out, `${name}-${w}.jpg`));
    }
    manifest[name] = { w: W, h: H, widths, fallback: 1200, desc: `composite: ${cells.map(i => CELLS[i][0]).join(', ')}`, color: GROUND };
    console.log(name, cells.length, 'cells');
  }
}
await fs.writeFile(path.join(out, 'manifest.json'), JSON.stringify(manifest, null, 1));
