import assert from 'node:assert/strict'
import fs from 'node:fs'
import test from 'node:test'
import { APPS, CHST } from '../public/chst/logo.js'
import { svgs } from '../scripts/icons.mjs'

const root = new URL('../public/', import.meta.url)
const read = (f) => fs.readFileSync(new URL(f, root), 'utf8')

const light = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
const contrast = (a, b) => { const [x, y] = [light(a), light(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05) }
const vars = (css) => Object.fromEntries([...css.matchAll(/--([\w-]+):\s*(#[0-9a-f]{6})/g)].map((m) => [m[1], m[2]]))

test('text can be read in light and dark', () => {
  const [day, night] = read('styles/tokens.css').split('@media (prefers-color-scheme: dark)')
  for (const [mode, t] of [['light', vars(day)], ['dark', vars(night)]]) {
    for (const text of ['ink', 'soft', 'link', 'danger', 'ok', 'warn']) for (const back of ['paper', 'raised']) {
      const c = contrast(t[text], t[back])
      assert.ok(c >= 4.5, `${mode}: --${text} on --${back} is ${c.toFixed(2)}`)
    }
  }
})

test('every logo has readable letters and a name that ends in CH', () => {
  for (const app of Object.values(APPS)) {
    assert.match(app.name, /^[A-Z]{2}CH$/)
    assert.ok(contrast(app.top, app.ink) >= 4.5, app.name)
  }
  assert.ok(contrast(CHST.color, CHST.ink) >= 4.5, 'CHST')
})

test('the icons match logo.js', () => {
  for (const [name, svg] of Object.entries(svgs)) assert.equal(read(`chst/icons/${name}`), svg, `${name} is old: npm run icons`)
})

test('the pages load nothing from other sites, and nothing that is missing', () => {
  for (const page of ['index.html', 'chst/index.html']) {
    for (const [, tag, url] of read(page).matchAll(/<(link|script|img)\b[^>]*?(?:href|src)="([^"]+)"/g)) {
      assert.doesNotMatch(url, /^(https?:)?\/\//, `${page}: ${tag} ${url}`)
      assert.ok(fs.existsSync(new URL(url, new URL(page, root))), `${page}: ${url}`)
    }
  }
})

test('CHST and every app in it are on the page, and has a colour behind it', () => {
  for (const id of ['chst', ...Object.keys(APPS)]) {
    assert.ok(read('index.html').includes(`<article data-app="${id}">`), id)
    assert.ok(read('site.css').includes(`.stage[data-app=${id}]`), id)
  }
})
