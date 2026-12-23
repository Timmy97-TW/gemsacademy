// 學科物件算圖（2026-12-23）：自己寫的路徑追蹤，用 Chrome 的 WebGL2 跑。
// 需要 playwright-core（或用環境變數 PLAYWRIGHT 指到它的資料夾）和 Chrome。算好的 PNG 再用 pack.mjs 收進 src/brand/subjects/。
// node tools/subject-render/render.mjs <輸出資料夾> <名稱,名稱|all> [像素=640] [取樣=600]
import { createRequire } from 'node:module'; import fs from 'node:fs'; import path from 'node:path'; import { ITEMS } from './items.mjs';
const require = createRequire(import.meta.url), here = path.dirname(new URL(import.meta.url).pathname);
const { chromium } = require(process.env.PLAYWRIGHT || 'playwright-core');
const [, , out, names, px = '640', spp = '600'] = process.argv, list = names === 'all' ? Object.keys(ITEMS) : names.split(',');
const glsl = fs.readFileSync(path.join(here, 'scene.glsl'), 'utf8'), f = v => Number(v).toFixed(4);
const font = process.env.FONT && fs.existsSync(process.env.FONT) ? fs.readFileSync(process.env.FONT).toString('base64') : '';
fs.mkdirSync(out, { recursive: true });
const b = await chromium.launch({ channel: 'chrome', headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });
try {
  const pg = await b.newPage(); pg.on('console', m => console.log(m.text()));
  await pg.setContent(`<style>${font ? `@font-face{font-family:D;src:url(data:font/woff2;base64,${font})}` : ''}</style><canvas id=c></canvas>`);
  for (const k of list) {
    const I = ITEMS[k], c = I.cam, src = glsl.replace('@@ITEM@@', () => `#define STEP ${f(I.step ?? .95)}\n#define DENS ${f(I.dens ?? 1)}\n#define GROUGH ${f(I.rough ?? .13)}\n#define CAMAZ ${f(c.az)}\n#define CAMEL ${f(c.el)}\n#define CAMW ${f(c.w)}\n#define CAMX ${f(c.x ?? 0)}\n#define CAMY ${f(c.y)}\n${I.code}`), t0 = Date.now();
    const url = await pg.evaluate(async ({ src, W, N, text, font }) => {
      const cv = document.createElement('canvas'); cv.width = cv.height = W; const g = cv.getContext('webgl2', { preserveDrawingBuffer: true }); g.getExtension('EXT_color_buffer_float'); g.getExtension('OES_texture_float_linear');
      const sh = (t, s) => { const o = g.createShader(t); g.shaderSource(o, s); g.compileShader(o); if (!g.getShaderParameter(o, g.COMPILE_STATUS)) throw new Error(g.getShaderInfoLog(o)); return o; };
      const prog = fs => { const p = g.createProgram(); g.attachShader(p, sh(g.VERTEX_SHADER, '#version 300 es\nvoid main(){vec2 p=vec2(gl_VertexID&1,gl_VertexID>>1)*4.-1.;gl_Position=vec4(p,0,1);}')); g.attachShader(p, sh(g.FRAGMENT_SHADER, fs)); g.linkProgram(p); if (!g.getProgramParameter(p, g.LINK_STATUS)) throw new Error(g.getProgramInfoLog(p)); return p; };
      const P = prog(src), tex = () => { const t = g.createTexture(); g.bindTexture(g.TEXTURE_2D, t); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA32F, W, W, 0, g.RGBA, g.FLOAT, null); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.NEAREST); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MAG_FILTER, g.NEAREST); const f = g.createFramebuffer(); g.bindFramebuffer(g.FRAMEBUFFER, f); g.framebufferTexture2D(g.FRAMEBUFFER, g.COLOR_ATTACHMENT0, g.TEXTURE_2D, t, 0); return { t, f }; };
      let a = tex(), z = tex(); g.bindVertexArray(g.createVertexArray());
      // 數字：畫在畫布上，算成距離場
      const TW = 384, TH = 192, d = new Float32Array(TW * TH).fill(1e3), T = g.createTexture();
      if (text) { const e = document.createElement('canvas'); e.width = TW; e.height = TH; const x = e.getContext('2d', { willReadFrequently: true }); const fam = font ? 'D' : 'Baskerville'; await document.fonts.load('600 100px ' + fam, text); x.font = `600 ${text.length > 2 ? 150 : 210}px ${fam}`; x.textAlign = 'center'; const m = x.measureText(text); x.fillText(text, TW / 2, TH / 2 + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2);
        const D = x.getImageData(0, 0, TW, TH).data, al = i => D[i * 4 + 3] / 255, edt = inv => { const INF = 1e9, G = new Float64Array(TW * TH); for (let i = 0; i < G.length; i++) { const v = inv ? 1 - al(i) : al(i); G[i] = v >= 1 ? 0 : v <= 0 ? INF : Math.max(0, .5 - v) ** 2; } const one = (n, get, set) => { const v = new Int32Array(n), zz = new Float64Array(n + 1), q = Float64Array.from({ length: n }, (_, i) => get(i)); let k = 0; zz[0] = -INF; zz[1] = INF; for (let i = 1; i < n; i++) { let s; do { const r = v[k]; s = (q[i] + i * i - q[r] - r * r) / (2 * i - 2 * r); } while (s <= zz[k] && --k > -1); k++; v[k] = i; zz[k] = s; zz[k + 1] = INF; } k = 0; for (let i = 0; i < n; i++) { while (zz[k + 1] < i) k++; set(i, q[v[k]] + (i - v[k]) ** 2); } }; for (let X = 0; X < TW; X++) one(TH, i => G[i * TW + X], (i, v) => G[i * TW + X] = v); for (let Y = 0; Y < TH; Y++) one(TW, i => G[Y * TW + i], (i, v) => G[Y * TW + i] = v); return G; };
        const o = edt(false), n = edt(true); for (let y = 0; y < TH; y++) for (let X = 0; X < TW; X++) { const i = y * TW + X; d[(TH - 1 - y) * TW + X] = Math.sqrt(o[i]) - Math.sqrt(n[i]); } }
      g.bindTexture(g.TEXTURE_2D, T); g.texImage2D(g.TEXTURE_2D, 0, g.R32F, TW, TH, 0, g.RED, g.FLOAT, d); for (const q of [g.TEXTURE_MIN_FILTER, g.TEXTURE_MAG_FILTER]) g.texParameteri(g.TEXTURE_2D, q, g.LINEAR); for (const q of [g.TEXTURE_WRAP_S, g.TEXTURE_WRAP_T]) g.texParameteri(g.TEXTURE_2D, q, g.CLAMP_TO_EDGE);
      g.useProgram(P); const u = n => g.getUniformLocation(P, n); g.uniform2f(u('uRes'), W, W); g.uniform1i(u('uPrev'), 0); g.uniform1i(u('uTxt'), 1); g.uniform2f(u('uTxtSize'), TW, TH); g.viewport(0, 0, W, W); g.enable(g.SCISSOR_TEST);
      const S = 4, tile = 160, one = new Float32Array(4); g.uniform1i(u('uSpp'), S);
      for (let n = 0; n * S < N; n++) { g.uniform1i(u('uFrame'), n + 1); g.activeTexture(g.TEXTURE0); g.bindTexture(g.TEXTURE_2D, a.t); g.activeTexture(g.TEXTURE1); g.bindTexture(g.TEXTURE_2D, T); g.bindFramebuffer(g.FRAMEBUFFER, z.f); for (let y = 0; y < W; y += tile) for (let x = 0; x < W; x += tile) { g.scissor(x, y, tile, tile); g.drawArrays(g.TRIANGLES, 0, 3); g.flush(); } g.readPixels(0, 0, 1, 1, g.RGBA, g.FLOAT, one); [a, z] = [z, a]; if (n % 8 === 0) await new Promise(r => setTimeout(r)); }
      const R = new Float32Array(W * W * 4); g.bindFramebuffer(g.FRAMEBUFFER, a.f); g.readPixels(0, 0, W, W, g.RGBA, g.FLOAT, R);
      // 以地面最亮處為白：地面除到 1，邊緣化進純白
      const cx = document.createElement('canvas'); cx.width = cx.height = W; const c2 = cx.getContext('2d'), im = c2.createImageData(W, W), ref = [0, 1, 2].map(ch => { const v = []; for (let y = 2; y < W; y += 4) for (const x of [3, W - 4]) v.push(R[(y * W + x) * 4 + ch] / R[(y * W + x) * 4 + 3]); v.sort((p, q) => p - q); return v[v.length >> 1]; });
      const curve = v => { v = v <= .8 ? v : v < 1 ? v : 1; v = Math.max(0, v); const s = v <= .0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - .055; return s; };
      for (let y = 0; y < W; y++) for (let x = 0; x < W; x++) { const i = (y * W + x) * 4, o = ((W - 1 - y) * W + x) * 4, dx = Math.abs(x / W * 2 - 1), dy = Math.abs(y / W * 2 - 1), e = Math.min(1, Math.max(0, (Math.max(dx, dy) - .86) / .13)), m = e * e * (3 - 2 * e); for (let ch = 0; ch < 3; ch++) { const v = curve(R[i + ch] / R[i + 3] / ref[ch] * 1.03); im.data[o + ch] = 255 * (v + (1 - v) * m) + .5; } im.data[o + 3] = 255; }
      c2.putImageData(im, 0, 0); const r = g.getExtension('WEBGL_debug_renderer_info'); window.gpu ??= console.log(g.getParameter(r.UNMASKED_RENDERER_WEBGL)) || 1; g.getExtension('WEBGL_lose_context').loseContext(); return cx.toDataURL('image/png');
    }, { src, W: +px, N: +spp, text: I.text || '', font: !!font });
    fs.writeFileSync(path.join(out, k + '.png'), Buffer.from(url.split(',')[1], 'base64')); console.log(k, ((Date.now() - t0) / 1000).toFixed(1) + 's');
  }
} finally { await b.close(); }
