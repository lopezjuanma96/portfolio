// The Chest's logos. CH never changes; the top half and the object on it do.
import { LETTERS } from './letters.js'

const INK = '#1d2226'
const TOP = 'M12 72V37q0-9 9-9h78q9 0 9 9v35z'
const BOTTOM = 'M12 72h96v31q0 9-9 9H21q-9 0-9-9z'
const stroke = (color, d, width = 8) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`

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
  sech: {
    name: 'SECH', top: '#f2b84b', ink: INK,
    parts: [`<circle cx="54" cy="14" r="9" fill="none" stroke="#b97a16" stroke-width="6"/>${stroke('#b97a16', 'M61 21l13 14')}`],
  },
}

/** Other objects that were considered. Shown on the logo sheet, not used anywhere. */
export const OPTIONS = {
  'WOCH, calendar rings': { ...APPS.woch, clasp: undefined, parts: [stroke('#5f8fe6', 'M38 14v20M82 14v20')] },
  'WOCH, alarm clock': { ...APPS.woch, clasp: undefined,
    parts: ['<g fill="#5f8fe6"><circle cx="34" cy="26" r="13"/><circle cx="86" cy="26" r="13"/><rect x="56" y="13" width="8" height="18" rx="4"/></g>'] },
  'SECH, photo': { ...APPS.sech,
    parts: ['<g transform="rotate(-7 60 24)"><rect x="34" y="8" width="52" height="40" rx="4" fill="#fff" stroke="#b97a16" stroke-width="4"/><path d="M39 30l12-12 9 9 7-6 14 13z" fill="#b97a16"/></g>'] },
}

const letter = (c, x, y, fill) => `<path d="${LETTERS[c]}" transform="translate(${x} ${y})" fill="${fill}"/>`
// Only seen on dark backgrounds, where the lower half would disappear.
const edge = (y) => `<path class="chest-edge" d="M13 ${y}V103q0 8 8 8h78q8 0 8-8V${y}" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="2"/>`
const CH = `<path d="${BOTTOM}" fill="${INK}"/>${edge(73)}${letter('C', 36, 107, '#fff')}${letter('H', 84, 107, '#fff')}`
const svg = (body, attrs) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" ${attrs}>${body}</svg>`

/** A still logo. `small` keeps one letter, for 24 px and less. */
export function logo(app, { small = false, extra = '' } = {}) {
  const [first, second] = app.name
  const body = small
    ? `<path d="M12 92V37q0-9 9-9h78q9 0 9 9v55z" fill="${app.top}"/><path d="M12 90h96v13q0 9-9 9H21q-9 0-9-9z" fill="${INK}"/>${edge(91)}
      <path d="${LETTERS[first]}" transform="translate(60 83) scale(1.5)" fill="${app.ink}"/>`
    : `<path d="${TOP}" fill="${app.top}"/>${letter(first, 36, 65, app.ink)}${letter(second, 84, 65, app.ink)}${CH}${app.clasp ?? ''}`
  return svg(extra + app.parts.join('') + body, `role="img" aria-label="${app.name}"`)
}

let count = 0
/**
 * A logo that changes from one app to another. Put it in `el`, load styles/chest.css, and
 * call the function it returns with an app's id. The page has to name the app in text:
 * this is decoration, and screen readers skip it.
 */
export function switchingLogo(el, start = 'lach') {
  const clip = `chest-top-${++count}`
  const each = (draw) => Object.entries(APPS).map(([id, app]) => draw(id, app)).join('')
  el.innerHTML = svg(`<clipPath id="${clip}"><path d="${TOP}"/></clipPath>
    ${each((id, app) => app.parts.map((p, i) => `<g class="chest-part" data-app="${id}" style="--n:${i}">${p}</g>`).join(''))}
    <path class="chest-top" d="${TOP}"/>
    <g clip-path="url(#${clip})">${each((id, app) => [...app.name].slice(0, 2).map((c, i) =>
    `<g class="chest-letter" data-app="${id}" style="--n:${i}">${letter(c, i ? 84 : 36, 65, app.ink)}</g>`).join(''))}</g>
    ${CH}
    ${each((id, app) => (app.clasp ? `<g class="chest-clasp" data-app="${id}">${app.clasp}</g>` : ''))}`, 'class="chest-logo" aria-hidden="true"')
  const all = [...el.querySelectorAll('[data-app]')]
  const top = el.querySelector('.chest-top')
  let now
  const show = (id) => {
    if (id === now) return
    // The new letters start below, wherever they were left.
    const arriving = all.filter((x) => x.dataset.app === id)
    arriving.forEach((x) => x.classList.add('from-below'))
    el.getBoundingClientRect()
    arriving.forEach((x) => { x.classList.remove('from-below', 'gone'); x.classList.add('on') })
    all.filter((x) => x.dataset.app === now).forEach((x) => { x.classList.remove('on'); x.classList.add('gone') })
    top.style.fill = APPS[id].top
    now = id
  }
  show(start)
  return show
}
