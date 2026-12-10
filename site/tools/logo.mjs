// Smaller copies of the supplied logo for the header and the footer (it is drawn about 100 to 150px wide):
// logo-160.png and logo-320.png beside the original 547px file, which stays untouched. Run after replacing the logo.
import sharp from 'sharp';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const dir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../src/brand');
for (const name of ['logo', 'logo-inverse'])
  for (const w of [160, 320]) {
    const out = path.join(dir, `${name}-${w}.png`);
    const info = await sharp(path.join(dir, `${name}.png`)).resize({ width: w, kernel: 'lanczos3' }).png({ compressionLevel: 9 }).toFile(out);
    console.log(path.basename(out), info.width + 'x' + info.height, info.size + ' bytes');
  }
