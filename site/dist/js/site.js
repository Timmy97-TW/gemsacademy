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

// The strip of photographs drifts slowly where there is a pointer and motion is welcome (a touch screen keeps it
// as a row to swipe). The row is doubled so it loops without a seam; it runs only while on screen, stops under
// the pointer or the keyboard's focus, and has a pause button of its own.
const fine = matchMedia('(hover: hover) and (pointer: fine)'), calm = matchMedia('(prefers-reduced-motion: reduce)');
document.querySelectorAll('[data-strip]').forEach(root => {
  const track = root.querySelector('.strip__track');
  if (!track || track.children.length < 3 || !fine.matches || calm.matches || !('IntersectionObserver' in window)) return;
  const n = track.children.length;
  for (const li of [...track.children]) {
    const c = li.cloneNode(true); c.classList.add('strip__clone'); c.setAttribute('aria-hidden', 'true');
    c.querySelectorAll('img').forEach(i => { i.alt = ''; i.loading = 'lazy'; i.removeAttribute('fetchpriority'); });
    track.append(c);
  }
  const fit = () => {
    const w = track.children[n].offsetLeft - track.children[0].offsetLeft;   // one copy of the row and its gap
    if (w > 0) { root.style.setProperty('--strip-w', w + 'px'); root.style.setProperty('--strip-dur', (w / (+root.dataset.stripSpeed || 36)).toFixed(1) + 's'); }
  };
  const pause = document.createElement('button');
  pause.type = 'button'; pause.className = 'loop-pause';
  const icon = on => `<svg viewBox="0 0 14 14" aria-hidden="true">${on ? '<path d="M3 2h3v10H3zM8 2h3v10H8z"/>' : '<path d="M4 2l8 5-8 5z"/>'}</svg>`;
  const setPaused = p => { root.classList.toggle('is-paused', p); pause.setAttribute('aria-label', p ? root.dataset.play : root.dataset.pause); pause.innerHTML = icon(!p); };
  setPaused(false);
  pause.addEventListener('click', () => setPaused(!root.classList.contains('is-paused')));
  root.append(pause);
  root.scrollLeft = 0; root.classList.add('is-live');
  fit(); new ResizeObserver(fit).observe(root);
  new IntersectionObserver(es => root.classList.toggle('is-on', es[es.length - 1].isIntersecting)).observe(root);
  calm.addEventListener('change', () => { if (calm.matches) setPaused(true); });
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
{
  const desk = matchMedia('(min-width: 1024px)'), hover = matchMedia('(hover: hover)');
  document.querySelectorAll('.nav__links > .nav__item').forEach(item => {
    const word = item.querySelector(':scope > .nav__link'), menu = item.querySelector(':scope > .nav__menu');
    if (!word || !menu) return;
    const subs = [...menu.querySelectorAll('a')], id = menu.id;
    const sync = () => {
      const inside = item.contains(document.activeElement);
      if (desk.matches) {
        word.setAttribute('aria-controls', id);
        word.setAttribute('aria-expanded', String(inside || (hover.matches && item.matches(':hover'))));
      } else { word.removeAttribute('aria-expanded'); word.removeAttribute('aria-controls'); }
      subs.forEach(a => { if (desk.matches && !inside) a.setAttribute('tabindex', '-1'); else a.removeAttribute('tabindex'); });
    };
    ['mouseenter', 'mouseleave', 'focusin', 'focusout'].forEach(e => item.addEventListener(e, () => setTimeout(sync)));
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
