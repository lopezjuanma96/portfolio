// CHST's logos. CH never changes. In an app it is the lower half, and the top half and the
// object on it say which app it is. In CHST itself it is on top: the lid the apps come out of.
import { LETTERS } from './letters.js'

const INK = '#1d2226'
const TOP = 'M12 72V37q0-9 9-9h78q9 0 9 9v35z'
const BOTTOM = 'M12 72h96v31q0 9-9 9H21q-9 0-9-9z'
const LID = 'M12 74V50q0-22 22-22h52q22 0 22 22v24z'
const stroke = (color, d, width = 8) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`

/** The set itself. */
export const CHST = {
  name: 'CHST', color: '#8a4b2a', ink: '#ffffff',
  clasp: '<rect x="53" y="63" width="14" height="18" rx="3" fill="#f2b84b"/><path d="M60 69v6" stroke="#8a4b2a" stroke-width="4" stroke-linecap="round"/>',
}

const amber = '#b97a16'
// The letters leave 26 units free in the middle, so the lens has to stay under that.
const lens = `<circle cx="60" cy="72" r="9.5" fill="${INK}" stroke="#fff" stroke-width="4"/><circle cx="60" cy="72" r="4" fill="#5f8fe6"/>`
const shutter = `<rect x="22" y="18" width="19" height="18" rx="4" fill="${amber}"/>`
const viewfinder = `<path d="M46 36l4-17q1-5 6-5h26q5 0 6 5l4 17z" fill="${amber}"/><rect x="60" y="18" width="18" height="7" rx="2" fill="#fff"/>`

/**
 * One entry per app. `parts` come out of the top, one after another, and are drawn
 * behind it. `clasp` sits on the line between the two halves.
 */
export const APPS = {
  lach: {
    name: 'LACH', top: '#4a5966', ink: '#ffffff',
    parts: [
      '<path d="M16 44V17q0-7 7-7h19q5 0 7 4l4 7h44q7 0 7 7v16z" fill="#ae412d"/>',
      '<path d="M14 44V26q0-7 7-7h43q5 0 7 4l3 3h26q6 0 6 6v12z" fill="#2f57c4"/>',
    ],
  },
  woch: {
    name: 'WOCH', top: '#a7c7ff', ink: INK,
    parts: ['<path d="M42 36V20q0-8 8-8h20q8 0 8 8v16" fill="none" stroke="#5f8fe6" stroke-width="8"/>'],
    clasp: '<rect x="54" y="66" width="12" height="12" rx="3" fill="#5f8fe6"/>',
  },
  sech: { name: 'SECH', top: '#f2b84b', ink: INK, parts: [viewfinder, shutter], clasp: lens },
}

/** Other objects that were considered. Shown on the logo sheet, not used anywhere. */
export const OPTIONS = {
  'SECH, magnifying glass': { ...APPS.sech, clasp: undefined,
    parts: [`<circle cx="53" cy="15" r="11" fill="#fff" stroke="${amber}" stroke-width="6"/>${stroke(amber, 'M62 24l12 12', 9)}`] },
  'SECH, camera without flash': { ...APPS.sech, parts: [shutter] },
  'SECH, photo': { ...APPS.sech, clasp: undefined,
    parts: [`<g transform="rotate(-7 60 24)"><rect x="34" y="8" width="52" height="40" rx="4" fill="#fff" stroke="${amber}" stroke-width="4"/><path d="M39 30l12-12 9 9 7-6 14 13z" fill="${amber}"/></g>`] },
  'WOCH, calendar rings': { ...APPS.woch, clasp: undefined, parts: [stroke('#5f8fe6', 'M38 14v20M82 14v20')] },
  'WOCH, alarm clock': { ...APPS.woch, clasp: undefined,
    parts: ['<g fill="#5f8fe6"><circle cx="34" cy="26" r="13"/><circle cx="86" cy="26" r="13"/><rect x="56" y="13" width="8" height="18" rx="4"/></g>'] },
}

const letter = (c, x, y, fill) => `<path d="${LETTERS[c]}" transform="translate(${x} ${y})" fill="${fill}"/>`
// Only seen on dark backgrounds, where the dark half would disappear.
const edge = (d) => `<path class="chst-edge" d="${d}" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="2"/>`
const under = (y) => `M13 ${y}V103q0 8 8 8h78q8 0 8-8V${y}`
const over = 'M13 71V50q0-21 21-21h52q21 0 21 21v21'
const CH = (y) => letter('C', 36, y, '#fff') + letter('H', 84, y, '#fff')
const svg = (body, attrs) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" ${attrs}>${body}</svg>`

/** A still logo. `small` keeps one letter, for 24 px and less. */
export function logo(app, { small = false, extra = '' } = {}) {
  const name = `role="img" aria-label="${app.name}"`
  if (app === CHST) {
    return svg(`${extra}<path d="${BOTTOM}" fill="${app.color}"/><path d="${LID}" fill="${INK}"/>${edge(over)}${small
      ? `<rect x="50" y="58" width="20" height="28" rx="4" fill="#f2b84b"/>`
      : `${CH(65)}${letter('S', 36, 107, app.ink)}${letter('T', 84, 107, app.ink)}${app.clasp}`}`, name)
  }
  const [first, second] = app.name
  return svg(extra + app.parts.join('') + (small
    ? `<path d="M12 92V37q0-9 9-9h78q9 0 9 9v55z" fill="${app.top}"/><path d="M12 90h96v13q0 9-9 9H21q-9 0-9-9z" fill="${INK}"/>${edge(under(91))}
      <path d="${LETTERS[first]}" transform="translate(60 83) scale(1.5)" fill="${app.ink}"/>`
    : `<path d="${TOP}" fill="${app.top}"/>${letter(first, 36, 65, app.ink)}${letter(second, 84, 65, app.ink)}<path d="${BOTTOM}" fill="${INK}"/>${edge(under(73))}${CH(107)}${app.clasp ?? ''}`), name)
}

let count = 0
/**
 * A logo that changes from one app to another, or to CHST. Put it in `el`, load
 * styles/chst.css, and call the function it returns with an app's id or 'chst'. The page
 * has to name the app in text: this is decoration, and screen readers skip it.
 */
export function switchingLogo(el, start = 'chst') {
  const n = ++count
  const each = (draw) => Object.entries(APPS).map(([id, app]) => draw(id, app)).join('')
  const clasps = { chst: CHST.clasp, ...Object.fromEntries(Object.entries(APPS).filter(([, a]) => a.clasp).map(([id, a]) => [id, a.clasp])) }
  el.innerHTML = svg(`<clipPath id="chst-all-${n}"><rect class="chst-corners" x="12" y="28" width="96" height="60"/><rect x="12" y="56" width="96" height="56" rx="9"/></clipPath>
    <clipPath id="chst-top-${n}"><rect x="12" y="28" width="96" height="45"/></clipPath>
    ${each((id, app) => app.parts.map((p, i) => `<g class="chst-part" data-app="${id}" style="--n:${i}">${p}</g>`).join(''))}
    <g clip-path="url(#chst-all-${n})">
      <path d="M12 72h96v40H12z" fill="${CHST.color}"/>${letter('S', 36, 107, CHST.ink)}${letter('T', 84, 107, CHST.ink)}
      <path class="chst-top" d="M12 28h96v44.5H12z"/>
      <g clip-path="url(#chst-top-${n})">${each((id, app) => [...app.name].slice(0, 2).map((c, i) =>
    `<g class="chst-letter" data-app="${id}" style="--n:${i}">${letter(c, i ? 84 : 36, 65, app.ink)}</g>`).join(''))}</g>
      <g class="chst-ch"><path d="M12 72h96v46H12z" fill="${INK}"/>${CH(107)}</g>
    </g>
    <g class="chst-edges">${edge(under(73))}${edge(over)}</g>
    ${Object.entries(clasps).map(([id, c]) => `<g class="chst-clasp" data-app="${id}">${c}</g>`).join('')}`, 'class="chst-logo" aria-hidden="true"')
  const root = el.firstElementChild
  const all = [...el.querySelectorAll('[data-app]')]
  const top = el.querySelector('.chst-top')
  let now
  const show = (id) => {
    if (id === now) return
    const arriving = all.filter((x) => x.dataset.app === id)
    // From the closed chest, the app is already waiting behind the lid.
    const hidden = now === 'chst' || now === undefined
    if (id !== 'chst') {
      root.classList.toggle('waiting', hidden)
      arriving.forEach((x) => x.classList.toggle('from-below', !hidden))
      if (hidden) for (const x of all) if (x.matches('.chst-letter')) x.classList.toggle('on', x.dataset.app === id)
      top.style.fill = APPS[id].top
    }
    root.getBoundingClientRect()
    root.classList.remove('waiting')
    // Behind the lid the last app stays as it was, so it goes with it.
    for (const x of all) {
      if (x.dataset.app === id) { x.classList.remove('from-below', 'gone'); x.classList.add('on') }
      else if (x.dataset.app === now && !(id === 'chst' && x.matches('.chst-letter'))) { x.classList.remove('on'); x.classList.toggle('gone', !hidden) }
    }
    root.classList.toggle('closed', id === 'chst')
    now = id
  }
  // It appears already in place, and only moves after that.
  root.classList.add('still')
  show(start)
  root.getBoundingClientRect()
  root.classList.remove('still')
  return show
}
