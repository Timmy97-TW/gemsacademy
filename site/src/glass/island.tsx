// Liquid Glass on the GEMS pages.
//
// The pages are static HTML; the glass kit (./liquid-glass, copied verbatim, MIT) is React. This file is the
// bridge: one React root that never renders markup of its own, only portals a glass canvas into elements the
// page already has. Nothing in the page depends on it: site.js loads this bundle only where WebGL2 exists, and
// until the first glass frame is drawn every element keeps the CSS look site.css gives it.
//
// Glass is used on the layer that floats over the page, where something passes behind it:
//   1. the header bar       frosted clear glass; photographs and coloured grounds bend at its rim as they scroll under
//   2. 預約諮詢 (.btn--primary) tinted glass in the button's own teal: swells under the pointer, grows when pressed
//   3. the 中文 / EN switch   the selection travels to the other language as a lens, then the page follows
import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { createRoot } from 'react-dom/client'

import { GlassLayer, type GlassOptics } from './liquid-glass/glass-layer'
import { GlassLens } from './liquid-glass/glass-lens'

// The bar's glass: GlassCard's own optics (a frosted face, the rim pulling what is behind it towards the
// centre), with a hairline on the rim so the bar keeps an edge on the white page.
const BAR: GlassOptics = {
  bendMode: 'radial',
  borderColor: '#0e2c3a',
  borderAlpha: 0.1,
  borderWidth: 1,
  frostMix: 1,
  frostEdge: 1,
  saturation: 1.5,
  refraction: 1,
  bendDepth: 0.7,
  bendCurve: 12,
  dispersion: 0,
  magnify: 0,
  light: 0,
  cursorLight: false,
  shadow: 0,
}

const reduced = matchMedia('(prefers-reduced-motion: reduce)')
/** How long the lens takes to reach the other language before the page follows it (ms). */
const TRAVEL = 380

function Lang({ link, track }: { link: HTMLAnchorElement; track: HTMLElement }) {
  const opts = () => [...track.querySelectorAll<HTMLElement>('[role="radio"]')]
  const [value, setValue] = useState(() => opts().findIndex((o) => o.classList.contains('is-on')))

  useEffect(() => {
    const home = value
    const select = (i: number) => {
      const all = opts()
      const hl = track.querySelector('[data-glass-highlight]')
      all.forEach((o, n) => {
        o.classList.toggle('is-on', n === i)
        o.setAttribute('aria-checked', String(n === i))
      })
      if (hl && all[i]) all[i].prepend(hl)
      setValue(i)
    }
    let leaving = 0
    const onClick = (e: MouseEvent) => {
      // a new tab, a download, a reader who asked for no motion: the link is a link
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || reduced.matches) return
      if (!track.querySelector('canvas') || getComputedStyle(opts()[home] ?? track).display === 'none') return
      e.preventDefault()
      if (leaving) return
      select(home === 0 ? 1 : 0)
      // site.js adds the section on screen to the link in its own click handler: read the address when leaving
      leaving = window.setTimeout(() => location.assign(link.href), TRAVEL)
    }
    // back from the other language (the page kept in memory): the switch shows this page's language again
    const onShow = (e: PageTransitionEvent) => {
      if (!e.persisted) return
      clearTimeout(leaving)
      leaving = 0
      select(home)
    }
    link.addEventListener('click', onClick)
    addEventListener('pageshow', onShow)
    return () => {
      link.removeEventListener('click', onClick)
      removeEventListener('pageshow', onShow)
      clearTimeout(leaving)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return createPortal(<GlassLens value={value} />, track)
}

function Glass() {
  const [found] = useState(() => {
    const host = (el: Element) => (el.setAttribute('data-glass-host', ''), el)
    const bars = [...document.querySelectorAll('.nav__bar')].map(host)
    const buttons = [...document.querySelectorAll('.btn--primary')].map(host)
    const langs = [...document.querySelectorAll<HTMLAnchorElement>('.nav a.lang')]
      .map((link) => ({ link, track: link.querySelector<HTMLElement>('.lang__track') }))
      .filter((x): x is { link: HTMLAnchorElement; track: HTMLElement } => !!x.track && !!x.track.querySelector('[data-glass-highlight]'))
    for (const { track } of langs) host(track)
    return { bars, buttons, langs }
  })
  return (
    <>
      {found.bars.map((el, i) => createPortal(<GlassLayer material="clear" tint={0.72} blur={10} swell={false} optics={BAR} />, el, `bar${i}`))}
      {found.buttons.map((el, i) => createPortal(<GlassLayer material="tinted" />, el, `btn${i}`))}
      {found.langs.map((x, i) => (
        <Lang key={i} {...x} />
      ))}
    </>
  )
}

const mount = document.createElement('div')
mount.hidden = true
document.body.append(mount)
createRoot(mount).render(<Glass />)
