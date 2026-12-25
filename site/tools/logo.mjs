// 2026-12-25：網站的 logo 是向量檔 src/brand/gems-logo.svg（白底）、gems-logo-inverse.svg（深色底）、gems-logo-word.svg
// （首頁動態版的字標），照註冊 logo（tools/logo-source）重描。這支產生還需要點陣圖的地方：logo.png（分享圖）、
// gem.png（手機主畫面圖示）、gem-32.png（分頁圖示；32px 太小，不放底影）。換 logo 後跑一次，再跑 tools/share.mjs。
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const dir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../src/brand');
const full = fs.readFileSync(path.join(dir, 'gems-logo.svg'), 'utf8');
const flat = fs.readFileSync(path.join(dir, 'gems-logo-inverse.svg'), 'utf8');
const gem = svg => svg.replace('0 0 547 160', '411 -10 134 134').replace(/<path fill="#[\s\S]*?<\/g>/, '');
const out = async (svg, w, h, name) => { const i = await sharp(Buffer.from(svg), { density: 288 }).resize(w, h).png({ compressionLevel: 9 }).toFile(path.join(dir, name)); console.log(name, i.width + 'x' + i.height, i.size + ' bytes'); };
await out(full, 1094, 320, 'logo.png');
await out(gem(full), 256, 256, 'gem.png');
await out(gem(flat), 32, 32, 'gem-32.png');
