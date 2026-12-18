// Builds share.jpg and share-en.jpg (1200x630), the picture a link to the Chinese or the English pages shows in
// LINE, Facebook or a search result.
// It is drawn by the site's own CSS and fonts in headless Chrome, so it always matches the pages:
//   node tools/share.mjs            (the dev server or `node build.mjs` must have filled dist/ first)
// The photograph shows the three trophies and no recognisable face on purpose: a link preview travels further than the site does.
import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const dir = path.join(dist, '_share');
const SHOOT = path.resolve(root, '../.claude/skills/design-taste-frontend/scripts/shoot.mjs');
// 這台沒有上面那支截圖腳本時，直接用本機 Chrome 的 headless 截圖（CHROME 可以指到別的執行檔）。
const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const hasShoot = await fs.access(SHOOT).then(() => true, () => false);
const PHOTO = 'trophies-close'; // a photograph the home page publishes (dist/img holds only used ones)

// 第六十批（2026-12-18）：大字跟著首頁首屏標題（Lika WEB-005 第 1 點，定位不只講科學研究）；原本是「學生科學研究孵化中心」。
const CARDS = [
  { file: 'share.jpg', lang: 'zh-Hant-TW', h1: '研究、實驗、<br>競賽與學科', p: '台北內湖・G5–G12<br>iGEM 2026 高中組三個獎項', size: 60 },
  { file: 'share-en.jpg', lang: 'en', h1: 'Research, Labs,<br>Competitions &amp;&nbsp;Subjects', p: 'Neihu, Taipei · G5–G12<br>iGEM 2026 · three awards', size: 52 },
];
const page = c => `<!doctype html><html lang="${c.lang}"><head><meta charset="utf-8">
<meta name="viewport" content="width=1200"><title>share</title><meta name="robots" content="noindex">
<link href="https://fonts.googleapis.com/css2?family=Source+Serif+4:opsz,wght@8..60,400..700&family=Libre+Franklin:wght@400..600&family=Noto+Serif+TC:wght@400;500&family=Noto+Sans+TC:wght@400;500&display=block" rel="stylesheet">
<style>
  html, body { margin: 0; width: 1200px; height: 630px; overflow: hidden; background: #ffffff; color: #201c20; }
  .card { display: grid; grid-template-columns: 560px 1fr; width: 1200px; height: 630px; }
  .txt { display: flex; flex-direction: column; justify-content: space-between; padding: 64px 32px 56px 64px; box-sizing: border-box; }
  .txt img { width: 230px; height: auto; display: block; }
  .txt h1 { font-family: "Source Serif 4", "Noto Serif TC", "Songti TC", serif; font-weight: 400; font-size: ${c.size}px; line-height: 1.24; letter-spacing: -0.01em; margin: 0; }
  /* a chat app shows this card about 330px wide: 32px here is the smallest line that can still be read there */
  .txt p { font: 400 32px/1.45 "Libre Franklin", "Noto Sans TC", "PingFang TC", sans-serif; color: #5a5758; margin: 22px 0 0; }
  .pic { margin: 28px 28px 28px 0; border-radius: 22px; overflow: hidden; background: #f3f4f4; }
  .pic img { width: 100%; height: 100%; object-fit: cover; object-position: 22% 50%; display: block; }
</style></head><body><div class="card">
  <div class="txt"><img src="../brand/logo.png" alt="GEMS Academy">
    <div><h1>${c.h1}</h1><p>${c.p}</p></div></div>
  <div class="pic"><img src="../img/${PHOTO}-1200.webp" alt=""></div>
</div></body></html>`;

const png = path.join(root, '.taste-skill/share.png');
const url = process.env.SHARE_URL || 'http://localhost:4322/_share/';
await fs.mkdir(path.join(root, 'src/static'), { recursive: true });
for (const c of CARDS) {
  await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(path.join(dir, 'index.html'), page(c));
  await fs.mkdir(path.dirname(png), { recursive: true });
  const r = hasShoot
    ? spawnSync(process.execPath, [SHOOT, '--url', url, '--w', '1200', '--h', '630', '--no-tiles', '--out', png, '--profile', path.join(root, '.taste-skill/chrome-shoot')], { cwd: root, stdio: 'inherit' })
    : spawnSync(CHROME, ['--headless=new', '--hide-scrollbars', '--force-device-scale-factor=1', '--window-size=1200,630', '--virtual-time-budget=10000', '--user-data-dir=' + path.join(root, '.taste-skill/chrome-shoot'), '--screenshot=' + png, url], { cwd: root, stdio: 'ignore' });
  if (r.status !== 0) process.exit(r.status || 1);
  const out = path.join(root, 'src/static', c.file);
  await sharp(png).extract({ left: 0, top: 0, width: 1200, height: 630 }).jpeg({ quality: 84, mozjpeg: true }).toFile(out);
  await fs.rm(dir, { recursive: true, force: true });
  console.log(c.file, (await fs.stat(out)).size, 'bytes');
}
