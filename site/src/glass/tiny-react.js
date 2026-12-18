// The part of React the glass kit uses, and nothing else (2026-12-18, 第六十七批).
//
// dist/js/glass.js was 337 KB, 210 KB of it react-dom, to do this: run three function components once, hand each
// a <canvas> inside an element the page already has, and run their effects. The kit (./liquid-glass) stays copied
// verbatim; build.mjs points its `react`, `react-dom`, `react-dom/client` and `react/jsx-runtime` imports here.
//
// What is covered, because island.tsx, glass-layer.tsx and glass-lens.tsx use it:
//   function components, fragments, arrays, portals, host elements with ref / style / attributes,
//   useState, useRef, useEffect, useLayoutEffect, useSyncExternalStore, isValidElement,
//   <style href precedence> hoisted to the top of <head> once per href, as React 19 does.
// What is not: keys and reordering (children are matched by position), context, memo, suspense, hydration, events
// on host elements beyond plain listeners. A component in the kit that needs one of those needs real React back
// (drop the `alias` in build.mjs).
//
// Timing follows React where the kit could tell the difference: the first render happens in a task of its own,
// layout effects run in the commit, passive effects of the first render in a later task, and a state change from
// an event re-renders in a microtask with its effects run straight after.

const EL = Symbol.for('tiny.element');
const PORTAL = Symbol.for('tiny.portal');
export const Fragment = Symbol.for('tiny.fragment');

export function jsx(type, props, key) { return { $$: EL, type, props: props || {}, key: key ?? null }; }
export const jsxs = jsx;
export const jsxDEV = jsx;
export function createElement(type, props, ...children) {
  const p = { ...(props || {}) };
  if (children.length) p.children = children.length === 1 ? children[0] : children;
  const key = p.key ?? null; delete p.key;
  return jsx(type, p, key);
}
export const isValidElement = (x) => !!x && typeof x === 'object' && x.$$ === EL;
export function createPortal(children, container, key = null) { return { $$: PORTAL, children, container, key }; }

// ---------------------------------------------------------------------------------------------------- hooks
let current = null, cursor = 0;
const hook = (make) => {
  const hs = current.hooks;
  if (cursor === hs.length) hs.push(make());
  return hs[cursor++];
};
const same = (a, b) => !!a && !!b && a.length === b.length && a.every((x, i) => Object.is(x, b[i]));

export function useState(init) {
  const node = current;
  const h = hook(() => ({ value: typeof init === 'function' ? init() : init, set: null }));
  h.set ||= (next) => {
    const v = typeof next === 'function' ? next(h.value) : next;
    if (Object.is(v, h.value)) return;
    h.value = v;
    schedule(node);
  };
  return [h.value, h.set];
}
export function useRef(init) { return hook(() => ({ current: init })); }
function effect(kind, fn, deps) {
  const h = hook(() => ({ kind, deps: undefined, cleanup: undefined, pending: null, first: true }));
  if (h.first || !deps || !same(deps, h.deps)) h.pending = fn;
  h.first = false;
  h.deps = deps;
}
export function useEffect(fn, deps) { effect('passive', fn, deps); }
export function useLayoutEffect(fn, deps) { effect('layout', fn, deps); }
export function useSyncExternalStore(subscribe, getSnapshot) {
  const value = getSnapshot();
  const [, bump] = useState(0);
  const seen = useRef(value);
  seen.current = value;
  useLayoutEffect(() => {
    const check = () => { if (!Object.is(getSnapshot(), seen.current)) bump((n) => n + 1); };
    check();
    return subscribe(check);
  }, [subscribe]);
  return value;
}

// ---------------------------------------------------------------------------------------------------- the tree
// A node is what a vnode became: { kind, v, dom?, kids[], hooks?, into } where `into` is the DOM parent its
// children are placed in.
const UNITLESS = /^(zIndex|opacity|flex|flexGrow|flexShrink|order|lineHeight|fontWeight|zoom|scale|aspectRatio|columnCount|gridRow|gridColumn|tabSize)$/;
const layoutQ = [], passiveQ = [];

function kindOf(v) {
  if (v == null || typeof v === 'boolean') return 'empty';
  if (typeof v === 'string' || typeof v === 'number') return 'text';
  if (Array.isArray(v)) return 'list';
  if (v.$$ === PORTAL) return 'portal';
  if (v.$$ === EL) return v.type === Fragment ? 'list' : typeof v.type === 'function' ? 'comp' : v.type === 'style' && v.props.href && v.props.precedence ? 'sheet' : 'host';
  return 'empty';
}
const kidsOf = (v) => (Array.isArray(v) ? v : v.props.children === undefined ? [] : [v.props.children]);
const alike = (node, v) => node.kind === kindOf(v) && (node.kind === 'text' || node.kind === 'empty' || node.kind === 'list' || node.kind === 'sheet'
  ? true : node.kind === 'portal' ? node.v.container === v.container : node.v.type === v.type);

function setProp(el, k, v, old) {
  if (k === 'children' || k === 'ref' || k === 'key') return;
  if (k === 'style') {
    for (const s in old || {}) if (!v || !(s in v)) el.style[s] = '';
    for (const s in v || {}) {
      const x = v[s];
      if (old && Object.is(old[s], x)) continue;
      if (s.startsWith('--')) el.style.setProperty(s, x);
      else el.style[s] = typeof x === 'number' && x !== 0 && !UNITLESS.test(s) ? `${x}px` : x == null ? '' : String(x);
    }
    return;
  }
  if (/^on[A-Z]/.test(k)) {
    const name = k.slice(2).toLowerCase();
    if (old) el.removeEventListener(name, old);
    if (v) el.addEventListener(name, v);
    return;
  }
  const attr = k === 'className' ? 'class' : k === 'htmlFor' ? 'for' : k;
  if (v == null || v === false) { if (/^(aria|data)-/.test(attr) && v === false) el.setAttribute(attr, 'false'); else el.removeAttribute(attr); }
  else el.setAttribute(attr, v === true ? (/^(aria|data)-/.test(attr) ? 'true' : '') : String(v));
}
const setRef = (ref, el) => { if (typeof ref === 'function') ref(el); else if (ref) ref.current = el; };

// React 19: a <style href precedence> is a resource. It lives in <head>, once per href, placed after the last
// style of the same precedence, or first in <head> when there is none.
function sheet(v) {
  const { href, precedence, children } = v.props;
  if ([...document.querySelectorAll('style[data-href]')].some((s) => s.getAttribute('data-href') === href)) return;
  const el = document.createElement('style');
  el.setAttribute('data-href', href);
  el.setAttribute('data-precedence', precedence);
  el.textContent = Array.isArray(children) ? children.join('') : String(children ?? '');
  const prior = [...document.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]')].filter((s) => s.getAttribute('data-precedence') === precedence).pop();
  if (prior) prior.after(el); else document.head.insertBefore(el, document.head.firstChild);
}

function mount(v, into, before = null) {
  const kind = kindOf(v), node = { kind, v, into, kids: [], dom: null, hooks: null, dead: false };
  if (kind === 'text') { node.dom = document.createTextNode(String(v)); into.insertBefore(node.dom, before); }
  else if (kind === 'sheet') sheet(v);
  else if (kind === 'host') {
    const el = (node.dom = document.createElement(v.type));
    for (const k in v.props) setProp(el, k, v.props[k]);
    node.kids = kidsOf(v).map((c) => mount(c, el));
    into.insertBefore(el, before);
    setRef(v.props.ref, el);
  }
  else if (kind === 'list') node.kids = kidsOf(v).map((c) => mount(c, into, before));
  else if (kind === 'portal') node.kids = [mount(v.children, v.container)];
  else if (kind === 'comp') { node.hooks = []; node.kids = [mount(run(node), into, before)]; queue(node); }
  return node;
}

function run(node) {
  const [c, i] = [current, cursor];
  current = node; cursor = 0;
  try { return node.v.type(node.v.props); } finally { current = c; cursor = i; }
}
function queue(node) {
  for (const h of node.hooks) if (h.pending) (h.kind === 'layout' ? layoutQ : passiveQ).push(h);
}
function firstDom(node) {
  if (node.kind === 'host' || node.kind === 'text') return node.dom;
  if (node.kind === 'portal') return null;
  for (const k of node.kids) { const d = firstDom(k); if (d) return d; }
  return null;
}
function unmount(node) {
  node.dead = true;
  for (const k of node.kids) unmount(k);
  if (node.hooks) for (const h of node.hooks) if (h.cleanup) { const c = h.cleanup; h.cleanup = undefined; c(); }
  if (node.kind === 'host') { setRef(node.v.props.ref, null); node.dom.remove(); }
  if (node.kind === 'text') node.dom.remove();
}

// Bring `node` in line with vnode `v`; returns the node that stands there now.
function patch(node, v) {
  if (!alike(node, v)) {
    const next = node.kind === 'portal' ? null : firstDom(node)?.nextSibling ?? null;
    unmount(node);
    return mount(v, node.into, next);
  }
  const old = node.v;
  node.v = v;
  if (node.kind === 'text') { if (String(old) !== String(v)) node.dom.data = String(v); }
  else if (node.kind === 'host') {
    for (const k in old.props) if (!(k in v.props)) setProp(node.dom, k, undefined, old.props[k]);
    for (const k in v.props) if (!Object.is(old.props[k], v.props[k])) setProp(node.dom, k, v.props[k], old.props[k]);
    children(node, kidsOf(v), node.dom);
    if (old.props.ref !== v.props.ref) { setRef(old.props.ref, null); setRef(v.props.ref, node.dom); }
  }
  else if (node.kind === 'list') children(node, kidsOf(v), node.into);
  else if (node.kind === 'portal') node.kids = [patch(node.kids[0], v.children)];
  else if (node.kind === 'comp') { node.kids = [patch(node.kids[0], run(node))]; queue(node); }
  return node;
}
function children(node, next, into) {
  const kids = [];
  for (let i = 0; i < next.length; i++) kids.push(i < node.kids.length ? patch(node.kids[i], next[i]) : mount(next[i], into));
  for (let i = next.length; i < node.kids.length; i++) unmount(node.kids[i]);
  node.kids = kids;
}

function flush(q) {
  const hs = q.splice(0);
  for (const h of hs) if (h.cleanup) { const c = h.cleanup; h.cleanup = undefined; c(); }
  for (const h of hs) { const fn = h.pending; h.pending = null; if (fn) { const c = fn(); h.cleanup = typeof c === 'function' ? c : undefined; } }
}

const dirty = new Set();
let waiting = false;
function schedule(node) {
  dirty.add(node);
  if (waiting) return;
  waiting = true;
  queueMicrotask(() => {
    waiting = false;
    const nodes = [...dirty];
    dirty.clear();
    for (const n of nodes) if (!n.dead) { n.kids = [patch(n.kids[0], run(n))]; queue(n); }
    flush(layoutQ);
    flush(passiveQ);
  });
}

const later = (fn) => { const c = new MessageChannel(); c.port1.onmessage = () => { c.port1.close(); fn(); }; c.port2.postMessage(0); };

export function createRoot(container) {
  let root = null;
  return {
    render(v) {
      later(() => {
        root = root ? patch(root, v) : mount(v, container);
        flush(layoutQ);
        later(() => flush(passiveQ));
      });
    },
    unmount() { if (root) unmount(root); root = null; },
  };
}

export default { createElement, Fragment, isValidElement, useState, useRef, useEffect, useLayoutEffect, useSyncExternalStore, createPortal, createRoot };
