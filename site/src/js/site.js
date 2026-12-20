// Small page behaviours the design kit does not cover.
// 1. The doorway on the home page: its two answers (grade, interests: the enquiry's first step without the school)
//    are kept on this device (never in the URL) and the enquiry page opens with them filled in.
// 2. The language switch lands on the same section of the other language's page.
const KEY = 'gems.enquiry.v2'; // the same key as js/wizard.js

function readDraft() {
  try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; }
}
function writeDraft(patch) {
  try {
    const d = readDraft();
    localStorage.setItem(KEY, JSON.stringify({ ...d, values: { ...(d.values || {}), ...patch }, ts: Date.now() }));
  } catch { /* private mode: the wizard simply starts empty */ }
}

const door = document.querySelector('[data-door]');
if (door) {
  const saved = readDraft().values || {};
  for (const name of ['grade', 'interests']) {
    const want = [].concat(saved[name] || []);
    door.querySelectorAll(`input[name="${name}"]`).forEach(el => { el.checked = want.includes(el.value); });
  }
  door.addEventListener('change', e => {
    const t = e.target; if (!t.name) return;
    if (t.type !== 'checkbox') { writeDraft({ [t.name]: t.value }); return; }
    // "not sure yet" stands alone, as on the enquiry page: picking it clears the others, and the other way round
    if (t.checked) door.querySelectorAll(`input[name="${t.name}"]`).forEach(i => { if ((t.value === 'advise') !== (i.value === 'advise')) i.checked = false; });
    writeDraft({ [t.name]: [...door.querySelectorAll(`input[name="${t.name}"]:checked`)].map(i => i.value) });
  });
}

// carry the section the reader is on across the language switch
document.querySelectorAll('[data-lang-switch]').forEach(a => {
  a.addEventListener('click', () => {
    const sections = [...document.querySelectorAll('main > section[id]')];
    const y = window.scrollY + window.innerHeight * 0.3;
    const cur = sections.filter(s => s.offsetTop <= y).pop();
    if (cur && window.scrollY > 200) a.href = a.href.split('#')[0] + '#' + cur.id;
  });
});

// 2b. The kit (assets/system.js, which runs before this file) names each menu's expand button in English
//     ("Show 關於 links"); the page's own language gives it its name instead (nav.expand in content/<lang>.mjs).
{
  const tpl = document.querySelector('.nav__links[data-expand]')?.dataset.expand;
  if (tpl) document.querySelectorAll('.nav__item').forEach(item => {
    const b = item.querySelector('.nav__expand'), l = item.querySelector('.nav__link')?.textContent.trim();
    if (b && l) b.setAttribute('aria-label', tpl.replace('%s', l));
  });
}

// 3. The nav marks the section on screen (aria-current), so a reader knows where they are.
const links = [...document.querySelectorAll('.nav__links .nav__link[href*="#"]')];
const spy = links.map(a => ({ a, el: document.getElementById(a.getAttribute('href').split('#')[1]) })).filter(x => x.el);
if (spy.length && document.querySelector('main > .hero')) {
  // sections the nav does not list belong to the listed one before them (the lab, the field and the portfolio to 研究)
  const all = [...document.querySelectorAll('main > section[id]')];
  let raf = 0;
  const mark = () => {
    raf = 0;
    const y = window.scrollY + window.innerHeight * 0.4;
    const cur = all.filter(s => s.offsetTop <= y).pop();
    let on = null;
    if (cur) for (const x of spy) if (x.el.offsetTop <= cur.offsetTop) on = x;
    // a section listed in an item's menu belongs to that item, wherever it sits on the page (the portfolio comes after 成果)
    const own = cur && document.querySelector('.nav__links .nav__menu a[href$="#' + cur.id + '"]')?.closest('.nav__item')?.querySelector('.nav__link');
    if (own) on = spy.find(x => x.a === own) || on;
    // the doorway to the form is not in the nav: nothing is marked there (it used to keep 問答 lit)
    if (cur && cur.id === 'enquire') on = null;
    for (const x of spy) { if (x === on) x.a.setAttribute('aria-current', 'location'); else x.a.removeAttribute('aria-current'); }
  };
  window.addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(mark); }, { passive: true });
  mark();
}

// A phone's first screen shows the hero's 預約諮詢 only; the header's copy appears once that one has scrolled away
// (see .nav--hold in site.css). Without an observer the header's button simply shows.
const holdNav = document.querySelector('.nav--hold'), heroBtn = document.querySelector('.hero .btn--primary');
if (holdNav) {
  if (heroBtn && 'IntersectionObserver' in window) new IntersectionObserver(([e]) => holdNav.classList.toggle('nav--hold', e.isIntersecting), { rootMargin: '-56px 0px 0px 0px' }).observe(heroBtn);
  else holdNav.classList.remove('nav--hold');
}

// "send to family" in the footer: a parent rarely decides alone. The link carries the page's title and address to
// LINE's own share screen (the parent picks the chat); it is offered on touch devices, where LINE is.
const share = document.querySelector('[data-share]');
if (share && matchMedia('(pointer: coarse)').matches) {
  const url = location.origin + location.pathname;
  share.href = 'https://line.me/R/share?text=' + encodeURIComponent(document.title + '\n' + url);
  share.parentElement.hidden = false;
}

// 首屏的照片列（第三十九批 w2，Lika WEB-005 第 3 點：原本只能暫停或繼續，不能自己滑）。
// 列的位置由這裡算（x，單位 px，0 到一份列寬之間循環），用 transform 畫出來；前面接一份、後面接至少一份複本，
// 所以往哪邊轉都沒有接縫。手機用手指左右滑、桌機用滑鼠拖或觸控板橫向捲、鍵盤用左右方向鍵、上一張／下一張按鈕都改 x。
// 自動捲動只在有滑鼠、沒有要求減少動態時跑（和原本一樣），只在畫面上時跑，滑鼠停在上面或鍵盤焦點在裡面時停。
// 使用者一動手就切到「暫停」，按鈕跟著變成「繼續」；放開後不自己恢復，要按「繼續」。
// 沒有 JS 時，.strip 是原生的橫向捲動列（site.css），照片一張不少。
const fine = matchMedia('(hover: hover) and (pointer: fine)'), calm = matchMedia('(prefers-reduced-motion: reduce)');
document.querySelectorAll('[data-strip]').forEach(root => {
  const track = root.querySelector('.strip__track');
  if (!track || track.children.length < 3 || !('ResizeObserver' in window)) return;
  const items = [...track.children], n = items.length, speed = +root.dataset.stripSpeed || 36;
  // 照片的載入由這一列自己管（2026-12-20，體檢-1219 第 1 項）。原本複本放回原生 lazy，瀏覽器和 system.js（load 之後把所有
  // lazy 改成 eager，免得照片框空白）都會立刻抓，十二張一打開就全下載。現在還沒載的照片把網址收在 data-lz-*（和 layout.mjs
  // 同一種收法），由 feed() 依這一列的位置放回去。同一張照片的本尊和複本一起放，繞回開頭換成另一份時不會空白。
  const URLS = ['srcset', 'src'], fed = new Set();
  const load = i => { i.loading = 'eager'; URLS.forEach(a => { const v = i.getAttribute('data-lz-' + a); if (v != null) { i.setAttribute(a, v); i.removeAttribute('data-lz-' + a); } }); };
  const feedOne = k => { fed.add(k); for (let j = k; j < track.children.length; j += n) track.children[j].querySelectorAll('img').forEach(load); };
  const copy = () => items.map((li, k) => {   // 複本不進無障礙樹
    const c = li.cloneNode(true); c.classList.add('strip__clone'); c.setAttribute('aria-hidden', 'true');
    c.querySelectorAll('img').forEach(i => {
      i.alt = ''; i.removeAttribute('fetchpriority'); i.setAttribute('data-lz-skip', '');
      if (fed.has(k)) { load(i); return; }
      // 先收 src 再收 srcset：反過來的話，Safari 在中間那一刻會去抓 src 的 jpg
      ['src', 'srcset'].forEach(a => { const v = i.getAttribute(a); if (v && !v.startsWith('data:')) { i.setAttribute('data-lz-' + a, v); i.removeAttribute(a); } });
      if (!i.hasAttribute('src')) i.setAttribute('src', `data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22${i.getAttribute('width') || 1}%22 height=%22${i.getAttribute('height') || 1}%22/%3E`);
    });
    return c;
  });
  track.prepend(...copy()); track.append(...copy());
  track.querySelectorAll('img').forEach(i => { i.draggable = false; });

  // 按鈕：上一張、下一張，有自動捲動時再加暫停／繼續（原本那顆，位置不變，在最右邊）
  const auto = fine.matches;
  const ctrl = document.createElement('div'); ctrl.className = 'strip__ctrl';
  const svg = d => `<svg viewBox="0 0 14 14" aria-hidden="true"><path d="${d}"/></svg>`;
  const btn = (cls, label, d) => { const b = document.createElement('button'); b.type = 'button'; b.className = cls; if (label) b.setAttribute('aria-label', label); if (d) b.innerHTML = svg(d); ctrl.append(b); return b; };
  const prev = btn('strip__step', root.dataset.prev || 'Previous', 'M9.5 2.5L5 7l4.5 4.5L8.4 12.6 2.8 7l5.6-5.6z');
  const next = btn('strip__step', root.dataset.next || 'Next', 'M4.5 2.5L9 7l-4.5 4.5 1.1 1.1L11.2 7 5.6 1.4z');
  const pause = auto ? btn('loop-pause') : null;
  const setPaused = p => {
    root.classList.toggle('is-paused', p);
    if (pause) { pause.setAttribute('aria-label', p ? root.dataset.play : root.dataset.pause); pause.innerHTML = svg(p ? 'M4 2l8 5-8 5z' : 'M3 2h3v10H3zM8 2h3v10H8z'); }
    wake();
  };
  root.append(ctrl);

  // 版面：offs 是每張照片的左緣（相對第一張），w 是一份列寬（含最後一個間距），pre 是前面那份複本的寬
  let x = 0, w = 0, pre = 0, lead = 0, offs = [], wide = [];
  const mod = v => (w ? ((v % w) + w) % w : 0);
  const draw = () => { track.style.transform = `translate3d(${-(pre + mod(x))}px,0,0)`; feed(); };
  // 看得到的照片一定放，左右再多放 ahead 個畫面寬。會自己捲動的（桌機）多放半個；手機一開始只放看得到的，使用者一動這一列
  // （按鈕、橫向拖、方向鍵、橫向捲）就多放一個，也就是快速甩一次最遠會到的地方。
  let ahead = auto && !calm.matches ? .5 : 0;
  const feed = () => {
    if (!w || fed.size === n) return;
    const cw = root.clientWidth, m = ahead * cw, at = mod(x);
    for (let k = 0; k < n; k++) {
      if (fed.has(k)) continue;
      for (let l = lead + offs[k] - at - w; l < cw + m; l += w) if (l + wide[k] > -m) { feedOne(k); break; }
    }
  };
  const engage = () => { if (ahead < 1) { ahead = 1; feed(); } };
  const fit = () => {
    const after = track.children[2 * n];
    if (!after) return;
    const base = items[0].offsetLeft, was = w;
    offs = items.map(li => li.offsetLeft - base);
    wide = items.map(li => li.offsetWidth);
    lead = track.children[0].offsetLeft;
    pre = base - lead;
    w = after.offsetLeft - base;
    if (!(w > 0)) return;
    // 後面的複本要夠：畫面最寬時也看不到列的尾巴
    while (track.children.length / n - 2 < Math.ceil(root.clientWidth / w)) track.append(...copy());
    if (was && was !== w) { x = x * w / was; if (anim) { anim.from = anim.from * w / was; anim.to = anim.to * w / was; } }
    draw();
  };

  // 一張一張走：從目前位置（正在走的話從要去的那張）找下一個或上一個照片左緣
  let anim = null;
  const ease = t => 1 - Math.pow(1 - t, 3);
  const go = (to, ms) => {
    if (calm.matches || ms <= 0) { anim = null; x = mod(to); draw(); return; }
    anim = { from: x, to, t0: performance.now(), ms }; wake();
  };
  const stop = () => { if (anim) { anim = null; x = mod(x); } };
  const edges = v => { const k = Math.floor(v / w), out = []; for (let m = k - 1; m <= k + 1; m++) for (const o of offs) out.push(o + m * w); return out; };
  const step = dir => {
    if (!w) return;
    const from = anim ? anim.to : x, es = edges(from);
    const to = dir > 0 ? Math.min(...es.filter(e => e > from + 2)) : Math.max(...es.filter(e => e < from - 2));
    if (anim) { x = anim.from + (anim.to - anim.from) * ease(Math.min(1, (performance.now() - anim.t0) / anim.ms)); }
    go(to, Math.min(700, Math.max(380, Math.abs(to - x) * 0.9)));
  };
  const userMove = () => { engage(); if (!root.classList.contains('is-paused')) setPaused(true); };
  prev.addEventListener('click', () => { userMove(); step(-1); });
  next.addEventListener('click', () => { userMove(); step(1); });
  if (pause) pause.addEventListener('click', () => setPaused(!root.classList.contains('is-paused')));

  // 按下按鈕或鍵盤焦點進來，就先去抓旁邊的照片，不等放開
  ctrl.addEventListener('pointerdown', engage); root.addEventListener('focusin', engage);

  // 鍵盤：焦點在列上（或它的按鈕上）時，左右方向鍵一次一張
  root.tabIndex = 0;
  root.addEventListener('keydown', e => {
    if (e.altKey || e.ctrlKey || e.metaKey || (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight')) return;
    e.preventDefault(); userMove(); step(e.key === 'ArrowRight' ? 1 : -1);
  });

  // 拖曳與手指滑：橫向移動超過 6px 才算拖（直向交給頁面捲動，touch-action: pan-y）；放開時照速度往前滑一段，停在最近一張的左緣
  let drag = null, moved = 0;
  root.addEventListener('pointerdown', e => {
    if (e.button !== 0 || e.target.closest('button') || !w) return;
    drag = { id: e.pointerId, sx: e.clientX, sy: e.clientY, x0: x, on: false, pts: [[e.timeStamp, e.clientX]] };
  });
  root.addEventListener('pointermove', e => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.sx;
    if (!drag.on) {
      if (Math.abs(dx) < 6) return;
      if (Math.abs(e.clientY - drag.sy) > Math.abs(dx)) { drag = null; return; }
      drag.on = true; stop(); drag.x0 = x + dx; drag.start = x; userMove();
      root.classList.add('is-dragging'); try { root.setPointerCapture(e.pointerId); } catch { /* none */ }
    }
    x = drag.x0 - dx; draw();
    drag.pts.push([e.timeStamp, e.clientX]); if (drag.pts.length > 6) drag.pts.shift();
  });
  const release = e => {
    if (!drag || e.pointerId !== drag.id) return;
    const d = drag; drag = null;
    if (!d.on) return;
    moved = performance.now(); root.classList.remove('is-dragging');
    // 第四十二批（w2）：速度的時間差至少算 16ms（事件幾乎同時到時速度不會爆大），往前滑的距離最多一個畫面寬，
    // 停點只在這個範圍裡的照片左緣挑，所以快速甩一次最多前進一個畫面寬
    const p = d.pts.filter(q => e.timeStamp - q[0] < 120), v = p.length > 1 ? (p[p.length - 1][1] - p[0][1]) / Math.max(16, p[p.length - 1][0] - p[0][0]) : 0;
    if (e.type === 'pointercancel' || calm.matches) { x = mod(x); draw(); return; }
    const cw = root.clientWidth, aim = x + Math.max(-cw, Math.min(cw, -v * 260));
    const es = edges(aim).filter(q => Math.abs(q - x) <= cw + 1), near = es.length ? es : edges(aim);
    let to = near.reduce((a, b) => (Math.abs(b - aim) < Math.abs(a - aim) ? b : a));
    // 拖了一段（40px 以上）卻會彈回原處時，改停在拖的方向上的下一張
    const dir = Math.sign(x - d.start);
    if (dir && Math.abs(x - d.start) > 40 && (to - d.start) * dir <= 2) { const ss = edges(d.start); to = dir > 0 ? Math.min(...ss.filter(e => e > d.start + 2)) : Math.max(...ss.filter(e => e < d.start - 2)); }
    go(to, Math.min(700, Math.max(260, Math.abs(to - x) * 1.2)));
  };
  root.addEventListener('pointerup', release); root.addEventListener('pointercancel', release);
  // 拖完放開不算點擊（照片日後若加連結或燈箱，也不會被誤觸）
  root.addEventListener('click', e => { if (performance.now() - moved < 300 && !e.target.closest('button')) { e.preventDefault(); e.stopPropagation(); } }, true);
  root.addEventListener('dragstart', e => e.preventDefault());

  // 觸控板橫向捲動（或 Shift＋滾輪）：照著移動；直向的滾輪照常捲頁面
  root.addEventListener('wheel', e => {
    let dx = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : (e.shiftKey ? e.deltaY : 0);
    if (!dx || !w) return;
    e.preventDefault();
    if (e.deltaMode === 1) dx *= 16; else if (e.deltaMode === 2) dx *= root.clientWidth;
    stop(); userMove(); x = mod(x + dx); draw();
  }, { passive: false });

  // 自動捲動：在畫面上、沒暫停、滑鼠不在上面、鍵盤焦點不在裡面
  let seen = !('IntersectionObserver' in window), hover = false, raf = 0, last = 0;
  const focusIn = () => { const a = document.activeElement; return !!a && root.contains(a) && a.matches(':focus-visible'); };
  const drifting = () => auto && !calm.matches && seen && !hover && !drag && !root.classList.contains('is-paused') && !focusIn();
  const frame = t => {
    raf = 0;
    const dt = last && t - last < 1000 ? t - last : 0; last = t;   // 分頁切走回來時不一次跳一大段
    if (anim) {
      const k = Math.min(1, (t - anim.t0) / anim.ms);
      x = anim.from + (anim.to - anim.from) * ease(k);
      if (k >= 1) { anim = null; x = mod(x); }
    } else if (drifting()) x = mod(x + speed * dt / 1000);
    else { last = 0; draw(); return; }
    draw(); raf = requestAnimationFrame(frame);
  };
  function wake() { if (!raf && (anim || drifting())) { last = 0; raf = requestAnimationFrame(frame); } }
  root.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') { hover = true; } });
  root.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') { hover = false; wake(); } });
  root.addEventListener('focusin', wake); root.addEventListener('focusout', () => setTimeout(wake));
  if (!seen) new IntersectionObserver(es => { seen = es[es.length - 1].isIntersecting; wake(); }).observe(root);
  calm.addEventListener('change', () => { if (calm.matches) setPaused(true); });

  root.scrollLeft = 0; root.classList.add('is-live');
  fit(); new ResizeObserver(fit).observe(root);
  setPaused(!auto || calm.matches);
});

// Liquid glass (src/glass): the header bar, 預約諮詢 and the language switch are drawn as glass where the browser
// has WebGL2. The bundle is asked for once the page has loaded and the browser is idle, so it never competes with
// the photographs; without it (an old browser, data saver, a failed download) every element keeps its CSS look.
if ('WebGL2RenderingContext' in window && !navigator.connection?.saveData) {
  const go = () => import(new URL('./glass.js', import.meta.url).href).catch(() => {});
  const idle = () => ('requestIdleCallback' in window ? requestIdleCallback(go, { timeout: 1200 }) : setTimeout(go, 150));
  if (document.readyState === 'complete') idle(); else addEventListener('load', idle, { once: true });
}

// 首頁頁尾的動態 logo：捲進畫面才開始畫（2026-12-10）
(() => { const els = document.querySelectorAll('.door__logo[data-logo]'); if (!els.length) return;
  if (!('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('is-seen')); return; }
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-seen'); io.unobserve(e.target); } }), { threshold: .4 });
  els.forEach(e => io.observe(e)); })();

// 首頁首屏：logo 的線畫完之後，下面那句小字才浮現（2026-12-10）
(() => { const k = document.querySelector('.hero__kicker--logo'); if (!k) return;
  const line = document.querySelector('.hero .hero__logo-line'); let done = false;
  const show = () => { if (done) return; done = true; setTimeout(() => k.classList.add('is-in'), 350); };
  if (!line || matchMedia('(prefers-reduced-motion: reduce)').matches) return show();
  line.addEventListener('animationend', show, { once: true }); setTimeout(show, 4000); })();

// 第二十六批 #4（2026-12-14）：手機選單用鍵盤打開時，焦點移到第一個選單項目，main 和 footer 加 inert，Tab 只在頁首裡走；
// 關閉時（Esc、關閉鍵）焦點回到「選單」按鈕。開關本身由套件 system.js 處理（.nav.is-open），這裡只跟著它。
{
  const nav = document.querySelector('header.nav'), toggle = nav?.querySelector('.nav__toggle');
  if (nav && toggle) {
    // 第二十七批（gate 附記②）：「跳到主要內容」指向 main，選單開著時 main 是 inert，它也一起 inert
    const rest = [document.querySelector('body > main'), document.querySelector('body > footer'), nav.querySelector('.skip-link')].filter(Boolean);
    let was = nav.classList.contains('is-open'), viaLink = false;
    // 點選單裡的連結而關閉時，焦點跟著連結走（同頁 #錨點），不拉回按鈕
    nav.addEventListener('click', e => { viaLink = !!e.target.closest?.('a[href]'); }, true);
    new MutationObserver(() => {
      const open = nav.classList.contains('is-open');
      if (open === was) return; was = open;
      rest.forEach(el => { el.inert = open; });
      if (open) nav.querySelector('.nav__links .nav__link')?.focus();
      else if (viaLink) viaLink = false;
      else if (!document.activeElement || document.activeElement === document.body || nav.contains(document.activeElement)) toggle.focus();
    }).observe(nav, { attributes: true, attributeFilter: ['class'] });
  }
}

// 第三十一批（2026-12-15，巡檢-1215 第 3 條）：桌機的「關於」「研究」帶 aria-expanded，跟著子選單開合
// （滑鼠移上去、或焦點在這一項裡）。收起的子選單在 site.css 裡只是被裁掉、仍在無障礙樹上，閱讀模式找得到；
// 它的連結在焦點不在這一項時設 tabindex="-1"，所以 Tab 和 Shift+Tab 走的順序和原本一樣
// （Tab 從字進子選單，Shift+Tab 從下一個字回到上一個字，不鑽進收起的子選單）。1023 以下拿掉這些，手機由展開鈕報狀態。
// 2026-12-20（體檢-1219 第 12 項）：焦點一進來就開放子選單的連結（原本晚一拍，Tab 連按會跳過）。Esc 收起子選單（.is-shut，
// 樣式在 site.css），焦點回到「關於」「研究」那個字；焦點或滑鼠離開這一項之後，下次照常打開。
{
  const desk = matchMedia('(min-width: 1024px)'), hover = matchMedia('(hover: hover)');
  document.querySelectorAll('.nav__links > .nav__item').forEach(item => {
    const word = item.querySelector(':scope > .nav__link'), menu = item.querySelector(':scope > .nav__menu');
    if (!word || !menu) return;
    const subs = [...menu.querySelectorAll('a')], id = menu.id;
    const sync = () => {
      const shut = item.classList.contains('is-shut'), inside = !shut && item.contains(document.activeElement);
      if (desk.matches) {
        word.setAttribute('aria-controls', id);
        word.setAttribute('aria-expanded', String(inside || (!shut && hover.matches && item.matches(':hover'))));
      } else { word.removeAttribute('aria-expanded'); word.removeAttribute('aria-controls'); }
      subs.forEach(a => { if (desk.matches && !inside) a.setAttribute('tabindex', '-1'); else a.removeAttribute('tabindex'); });
    };
    const reset = () => { if (!item.contains(document.activeElement) && !item.matches(':hover')) item.classList.remove('is-shut'); sync(); };
    item.addEventListener('focusin', sync);
    item.addEventListener('mouseenter', () => { item.classList.remove('is-shut'); setTimeout(sync); });
    ['mouseleave', 'focusout'].forEach(e => item.addEventListener(e, () => setTimeout(reset)));
    // 掛在 window 的捕捉階段，比 system.js 早：它遇到 Esc 會直接讓焦點消失
    addEventListener('keydown', e => {
      if (e.key !== 'Escape' || !desk.matches || word.getAttribute('aria-expanded') !== 'true') return;
      const had = item.contains(document.activeElement);
      item.classList.add('is-shut');
      if (had) { e.stopPropagation(); word.focus(); }
      sync();
    }, true);
    desk.addEventListener('change', sync);
    sync();
  });
}

// 第三十二批（巡檢-1215-二 發現 D）：列印時，首頁成長檔案改用沒有動畫的靜態版（三步的照片照自己的比例排好），
// 不印釘住的舞台（460svh 高，印出來是好幾頁空白）。印完放回 .is-live，growth.js 照常接著動。
{
  const g = document.querySelector('#portfolio.growth');
  if (g) {
    let held = false;
    const before = () => { if (g.classList.contains('is-live')) { held = true; g.classList.remove('is-live'); } };
    const after = () => { if (held) { held = false; g.classList.add('is-live'); dispatchEvent(new Event('resize')); } };
    addEventListener('beforeprint', before); addEventListener('afterprint', after);
    matchMedia('print').addEventListener('change', e => (e.matches ? before() : after()));
  }
}
