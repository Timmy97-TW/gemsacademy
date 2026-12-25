// GEMS Academy — static site build.
//   node build.mjs            build into dist/
//   node build.mjs --serve    build, then serve dist/ on http://localhost:4321 and rebuild on change
// No framework: pages are template functions in src/pages, copy lives in src/content/<lang>.mjs,
// site-wide facts (contacts, form endpoint) live in src/site.config.mjs.
import { createHash } from 'node:crypto';
import fs from 'node:fs/promises';
import fss from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import http from 'node:http';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { spawn } from 'node:child_process';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const SRC = path.join(ROOT, 'src');
const DIST = path.join(ROOT, 'dist');
const KIT = path.join(ROOT, 'assets');
const args = process.argv.slice(2);

// Kit parts the pages actually load (the kit folder itself is never edited).
const KIT_COPY = [
  'system.css', 'system.js',
  'ui/cards.css', 'ui/base.css', 'ui/ui.js',
  'motion', 'backgrounds/backgrounds.css', 'backgrounds/backgrounds.js',
  'layout/layout.css', 'layout/layout.js', 'layout/heroes.json',
  'icons/icon.css',
  'moments/moments.js', 'moments/lib.js', 'moments/index.json',
  'moments/pinned-chapters', 'moments/word-highlight', 'moments/photo-chapters',
];

// 第六十七批：src/brand 裡只當來源留著、沒有頁面引用的檔，不複製到線上。四個 iGEM 圖示目前沒有對應的獎項
// （src/pages/igem.mjs 的 ICON 用到時從這裡拿掉）；hubot-sans.ttf 是 hubot-sans.woff2 的來源（tools/hubot.py）。
const BRAND_SRC_ONLY = new Set(['education.svg', 'igem-competition.svg', 'presentation.svg', 'safety-and-security.svg', '來源.md', 'hubot-sans.ttf']);

async function copy(from, to, skip) {
  const st = await fs.stat(from).catch(() => null);
  if (!st) return;
  if (st.isDirectory()) {
    await fs.mkdir(to, { recursive: true });
    for (const e of await fs.readdir(from)) {
      if (e === '.DS_Store' || e.startsWith('demo') || e.startsWith('_') || skip?.has(e)) continue;
      await copy(path.join(from, e), path.join(to, e), skip);
    }
  } else {
    await fs.mkdir(path.dirname(to), { recursive: true });
    await fs.copyFile(from, to);
  }
}

async function load(rel) {
  // cache-bust so --serve picks up edits
  return import(pathToFileURL(path.join(SRC, rel)).href + '?t=' + Date.now());
}

// 第八十批（2026-12-18）：樣式與程式裡有內部註解，發布前去掉註解與空白（只動空白，不改名、不改語法）。
// src/css、src/js 各檔，以及頁面裡的 inline <script>（JSON 資料除外）。glass.js 在 glass() 已經壓過。
async function slim() {
  const { transform } = await import('esbuild');
  for (const [dir, loader] of [['css', 'css'], ['js', 'js']]) {
    for (const f of await fs.readdir(path.join(SRC, dir))) {
      if (!f.endsWith('.' + loader)) continue;
      const { code } = await transform(await fs.readFile(path.join(SRC, dir, f), 'utf8'), { loader, minifyWhitespace: true, charset: 'utf8', legalComments: 'none' });
      await fs.writeFile(path.join(DIST, dir, f), code);
    }
  }
}
// 2026-12-25：樣式檔和 js/ 的網址帶上內容的版本碼（site.css?v=1a2b3c4d）。內容一改網址就換，瀏覽器和 Cloudflare 不會再拿舊檔配新頁面
// （換 logo 那次，留著舊樣式的瀏覽器把首頁寶石畫得很小）。assets/ 的 js 互相 import，網址要一致，所以不加。
function versioned(html, rel) {
  return html.replace(/((?:href|src)=")([^"?]+\.(?:css|js))"/g, (all, attr, url) => {
    if (!url.startsWith(rel)) return all;
    const file = url.slice(rel.length);
    if (!file.endsWith('.css') && !file.startsWith('js/')) return all;
    return `${attr}${url}?v=${createHash('sha256').update(fss.readFileSync(path.join(DIST, file))).digest('hex').slice(0, 8)}"`;
  });
}
const slimmed = new Map();
async function slimInline(html) {
  const { transform } = await import('esbuild');
  for (const m of [...html.matchAll(/(<script>)([\s\S]*?)(<\/script>)/g)]) {
    if (!/\/\*|\/\//.test(m[2])) continue;
    if (!slimmed.has(m[2])) slimmed.set(m[2], (await transform(m[2], { loader: 'js', minifyWhitespace: true, charset: 'utf8', legalComments: 'none' })).code.trim());
    html = html.replace(m[0], () => m[1] + slimmed.get(m[2]) + m[3]);
  }
  return html;
}

// The liquid glass bundle: src/glass/island.tsx with the glass kit (src/glass/liquid-glass, copied
// verbatim) in one file, dist/js/glass.js. site.js asks for it only where WebGL2 exists. Built again only when
// something under src/glass changed.
async function glass() {
  const dir = path.join(SRC, 'glass'), out = path.join(DIST, 'js/glass.js');
  const newest = async d => Math.max(0, ...await Promise.all((await fs.readdir(d, { withFileTypes: true })).map(async e =>
    e.isDirectory() ? newest(path.join(d, e.name)) : (await fs.stat(path.join(d, e.name))).mtimeMs)));
  const [src, built] = await Promise.all([newest(dir), fs.stat(out).then(s => s.mtimeMs, () => 0)]);
  if (built > src) return;
  const { build: bundle } = await import('esbuild');
  await bundle({
    entryPoints: [path.join(dir, 'island.tsx')], outfile: out, bundle: true, format: 'esm', target: 'es2020', minify: true,
    jsx: 'automatic', define: { 'process.env.NODE_ENV': '"production"' }, legalComments: 'none', logLevel: 'warning',
    // 第六十七批：the kit's React imports go to src/glass/tiny-react.js (the few hooks it uses), not react-dom: 337 KB -> under 130 KB
    alias: Object.fromEntries(['react', 'react-dom', 'react-dom/client', 'react/jsx-runtime'].map(m => [m, path.join(dir, 'tiny-react.js')])),
    banner: { js: '/* Liquid Glass (MIT, github.com/bilalgursen/liquid-glass), bundled for GEMS Academy. */' },
  });
}

// 2026-12-20：清單裡沒有模糊預覽（lqip）的照片，建置時補上（作法同 tools/lqip.mjs），網路慢時照片框不會全空。
// 新照片常忘了跑 lqip.mjs，這時有 61 張缺。去背的圖（有透明）不補。只補在記憶體裡，不改 manifest.json。
async function fillLqip(manifest) {
  const { default: sharp } = await import('sharp');
  await Promise.all(Object.entries(manifest).map(async ([slug, m]) => {
    const src = path.join(SRC, 'img', `${slug}-${m.widths[0]}.webp`);
    if (m.lqip || !fss.existsSync(src) || (await sharp(src).metadata()).hasAlpha) return;
    const buf = await sharp(src).resize({ width: 20 }).blur(1.2).webp({ quality: 35, effort: 6 }).toBuffer();
    m.lqip = `data:image/webp;base64,${buf.toString('base64')}`;
  }));
}

export async function build() {
  const t0 = Date.now();
  const { default: config } = await load('site.config.mjs');
  const { pages: staticPages, pagesFor } = await load('pages/index.mjs');
  const pages = t => [...staticPages, ...pagesFor(t)];
  const langs = {};
  for (const l of config.langs) langs[l.code] = (await load(`content/${l.code}.mjs`)).default;
  // a page's copy may live in a file of its own, src/content/pages/<name>.mjs ({ zh, en }); it joins the language's
  // copy under t.<name>, so the Chinese font subset (cjkOf in layout.mjs) still sees every character
  for (const f of (await fs.readdir(path.join(SRC, 'content/pages')).catch(() => [])).filter(f => f.endsWith('.mjs')).sort()) {
    const both = (await load(`content/pages/${f}`)).default;
    for (const l of config.langs) langs[l.code][f.slice(0, -4)] = both[l.code];
  }
  // 第三十四批：本機切換預約諮詢頁的兩種樣子。GEMS_FORM_ENDPOINT 蓋過 site.config.mjs 的 form.endpoint；
  // GEMS_FORM_PREVIEW=1 在沒有網址時照樣放表單（送出只在本機假裝成功）。兩者都沒設時照 site.config.mjs。
  if (process.env.GEMS_FORM_ENDPOINT != null) config.form.endpoint = process.env.GEMS_FORM_ENDPOINT;
  if (process.env.GEMS_FORM_PREVIEW === '1') config.form.preview = true;
  const manifest = JSON.parse(await fs.readFile(path.join(SRC, 'img/manifest.json'), 'utf8'));
  await fillLqip(manifest);

  await fs.mkdir(DIST, { recursive: true });
  for (const k of KIT_COPY) await copy(path.join(KIT, k), path.join(DIST, 'assets', k));
  await copy(path.join(SRC, 'brand'), path.join(DIST, 'brand'), BRAND_SRC_ONLY);
  await copy(path.join(SRC, 'css'), path.join(DIST, 'css'));
  await copy(path.join(SRC, 'js'), path.join(DIST, 'js'));
  await copy(path.join(SRC, 'static'), DIST);
  await glass();
  await slim();

  let count = 0;
  const used = new Set(); // image files the pages actually ask for
  for (const lang of config.langs) {
    for (const page of pages(langs[lang.code])) {
      // zh-TW is the default language at the site root; other languages live under /<code>/
      const dir = [lang.prefix, page.path].filter(Boolean).join('/');
      const depth = dir ? dir.split('/').length : 0;
      const rel = depth ? '../'.repeat(depth) : './';
      const ctx = { config, lang, t: langs[lang.code], rel, page, manifest, langs, pages: staticPages,
        // link to another page in the same language / the same page in another language
        href: (p = '') => rel + [lang.prefix, p].filter(Boolean).map(s => s + '/').join(''),
        alt: (other) => rel + [other.prefix, page.path].filter(Boolean).map(s => s + '/').join(''),
      };
      const html = versioned(await slimInline(page.render(ctx)), rel);
      const out = path.join(DIST, dir, 'index.html');
      await fs.mkdir(path.dirname(out), { recursive: true });
      await fs.writeFile(out, html);
      for (const m of html.matchAll(/img\/([a-z0-9-]+\.(?:webp|jpe?g|png))/g)) used.add(m[1]);
      count++;
    }
  }
  // 第三十二批：404.html at the root, for GitHub Pages. It is shown under any missing address, so its links and
  // files start from the site's root path (config.base) instead of ../ (src/pages/notfound.mjs).
  {
    const { render } = await load('pages/notfound.mjs');
    const lang = config.langs[0], rel = config.base || '/', page = { id: 'notfound', path: '' };
    const ctx = { config, lang, t: langs[lang.code], rel, page, manifest, langs, pages: staticPages,
      href: (p = '') => rel + [lang.prefix, p].filter(Boolean).map(s => s + '/').join(''),
      alt: (other) => rel + [other.prefix].filter(Boolean).map(s => s + '/').join(''),
    };
    const html = versioned(await slimInline(render(ctx)), rel);
    await fs.writeFile(path.join(DIST, '404.html'), html);
    for (const m of html.matchAll(/img\/([a-z0-9-]+\.(?:webp|jpe?g|png))/g)) used.add(m[1]);
  }
  // only the photographs a page uses are published: src/img holds every prepared photograph, dist/img the used ones
  const imgOut = path.join(DIST, 'img');
  await fs.mkdir(imgOut, { recursive: true });
  for (const f of await fs.readdir(imgOut)) if (!used.has(f)) await fs.rm(path.join(imgOut, f), { recursive: true, force: true });
  for (const f of used) {
    const from = path.join(SRC, 'img', f), to = path.join(imgOut, f);
    const [a, b] = await Promise.all([fs.stat(from).catch(() => null), fs.stat(to).catch(() => null)]);
    if (!a) { console.warn('missing image', f); continue; }
    if (!b || b.size !== a.size || b.mtimeMs < a.mtimeMs) await fs.copyFile(from, to);
  }
  console.log(`built ${count} pages, ${used.size} images in ${Date.now() - t0}ms`);
  // What the academy still has to supply before the site can go live. Printed once per run of this
  // script (not on every rebuild while serving), so it is seen and not scrolled past.
  if (!build.warned && !process.env.GEMS_REBUILD) {
    build.warned = true;
    const c = config.contact, todo = [];
    if (!config.form.endpoint) todo.push('form.endpoint is empty: the enquiry form cannot send (ops/apps-script/README.md)');
    if (!(c.email || c.phone || c.lineId)) todo.push('no contact.email, contact.phone or contact.lineId: a parent has no way to reach the academy, and the privacy notice has no address for data requests');
    if (!c.lineId) todo.push('contact.lineId is empty: the form does not offer LINE (a LINE Official Account cannot message a parent first)');
    if (!config.legal.entity) todo.push('legal.entity is empty: the privacy notice names the brand, not the registered organisation');
    if (!config.legal.registration) todo.push('legal.registration is empty: no registration number a parent can look up (footer, privacy notice)');
    if (!config.origin) todo.push('origin is empty: canonical, hreflang and the share picture use the GitHub Pages address (SITE_NOW in src/lib/layout.mjs)');
    if (!c.replyDays) todo.push('contact.replyDays is empty: the confirmation screen promises no reply time');
    if (todo.length) console.log('\nbefore launch, set in src/site.config.mjs:\n' + todo.map(x => '  - ' + x).join('\n') + '\n');
  }
}

const MIME = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.json': 'application/json', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.txt': 'text/plain; charset=utf-8', '.xml': 'application/xml', '.woff2': 'font/woff2' };

function serve(port) {
  http.createServer(async (req, res) => {
    try {
      let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
      let file = path.join(DIST, p);
      if (!file.startsWith(DIST)) { res.writeHead(403); return res.end(); }
      let st = await fs.stat(file).catch(() => null);
      if (st?.isDirectory()) {
        if (!p.endsWith('/')) { res.writeHead(301, { Location: p + '/' }); return res.end(); }
        file = path.join(file, 'index.html'); st = await fs.stat(file).catch(() => null);
      }
      if (!st) { res.writeHead(404, { 'Content-Type': 'text/plain' }); return res.end('Not found'); }
      const type = MIME[path.extname(file)] || 'application/octet-stream';
      // text is sent compressed, as every static host sends it, so what is measured here is what a visitor downloads
      const gz = /^(text\/|application\/json|image\/svg)/.test(type) && /\bgzip\b/.test(req.headers['accept-encoding'] || '');
      res.writeHead(200, { 'Content-Type': type, 'Cache-Control': 'no-store', ...(gz ? { 'Content-Encoding': 'gzip', Vary: 'Accept-Encoding' } : {}) });
      gz ? fss.createReadStream(file).pipe(zlib.createGzip()).pipe(res) : fss.createReadStream(file).pipe(res);
    } catch (e) { res.writeHead(500); res.end(String(e)); }
  }).listen(port, () => console.log(`serving dist on http://localhost:${port}`));
}

if (args.includes('--serve')) {
  // each rebuild runs in a fresh process, so edits to any module (pages, lib, content) are picked up
  const rebuild = () => new Promise(res => spawn(process.execPath, [fileURLToPath(import.meta.url)], { stdio: 'inherit', env: { ...process.env, GEMS_REBUILD: '1' } }).on('exit', res));
  await rebuild();
  serve(Number(process.env.PORT) || 4321);
  let timer = null, busy = false, again = false;
  const run = async () => { if (busy) { again = true; return; } busy = true; await rebuild(); busy = false; if (again) { again = false; run(); } };
  fss.watch(SRC, { recursive: true }, (_e, f) => {
    if (f && f.startsWith('img')) return;
    clearTimeout(timer); timer = setTimeout(run, 150);
  });
} else {
  await build().catch(e => { console.error(e); process.exit(1); });
}
