// The tab icon (第二十七批 b, 2026-12-14): a 32px copy of the supplied gem mark, src/brand/gem-32.png. A browser tab
// draws it at 16px (32 on a 2x screen); the original gem.png (26 KB) stays untouched and is still the apple-touch-icon.
// Same process as tools/logo.mjs. Run after replacing gem.png.
import sharp from 'sharp';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const dir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../src/brand');
const out = path.join(dir, 'gem-32.png');
const info = await sharp(path.join(dir, 'gem.png')).resize({ width: 32, height: 32, fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 }, kernel: 'lanczos3' }).png({ compressionLevel: 9 }).toFile(out);
console.log(path.basename(out), info.width + 'x' + info.height, info.size + ' bytes');
