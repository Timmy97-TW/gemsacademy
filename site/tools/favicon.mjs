// The tab icon and the home-screen icon.
// 第五十四批（w3，2026-12-16）：改成新標誌的徽章（八角框＋Source Serif 4 的 G，src/lib/brand.mjs 的 iconSVG）。
// 輸出到 src/brand：favicon.svg（現代瀏覽器）、icon-32.png、icon-16.png（舊瀏覽器、Windows）、apple-touch-icon.png（180px，白底）。
// G 是 tools/brand-g.mjs 從 Chrome 實際載入的 webfont 描出來的 path，所以這裡用 sharp 把 SVG 轉成 PNG 就和網頁上的字一樣，
// 不需要字型檔。舊的 gem-32.png、gem.png 留著，改回時把 layout.mjs 的 <link rel="icon"> 換回即可。
// 執行：node tools/favicon.mjs（先跑過 tools/brand-g.mjs）
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { fileURLToPath } from 'node:url';
import { iconSVG } from '../src/lib/brand.mjs';

const dir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../src/brand');
fs.writeFileSync(path.join(dir, 'favicon.svg'), iconSVG({ size: 64 }));
const png = async (svg, px, name) => {
  const info = await sharp(Buffer.from(svg), { density: 72 * 8 }).resize(px, px, { kernel: 'lanczos3' }).png({ compressionLevel: 9 }).toFile(path.join(dir, name));
  console.log(name, info.width + 'x' + info.height, info.size + ' bytes');
};
await png(iconSVG({ size: 64 }), 32, 'icon-32.png');
await png(iconSVG({ size: 64 }), 16, 'icon-16.png');
await png(iconSVG({ size: 180, detail: true, bg: true }), 180, 'apple-touch-icon.png');
console.log('favicon.svg', fs.statSync(path.join(dir, 'favicon.svg')).size + ' bytes');
