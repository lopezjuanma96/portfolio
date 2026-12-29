// Writes public/chest/icons from logo.js. Run: npm run icons (needs rsvg-convert, from librsvg).
import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import { APPS, logo } from '../public/chest/logo.js'

const dir = new URL('../public/chest/icons/', import.meta.url)
const DARK_ONLY = '<style>.chest-edge{display:none}@media(prefers-color-scheme:dark){.chest-edge{display:inline}}</style>'
const oneLine = (s) => `${s.replace(/\n\s*/g, '')}\n`

export const svgs = Object.fromEntries(Object.entries(APPS).flatMap(([id, app]) => [
  [`${id}.svg`, oneLine(logo(app, { extra: DARK_ONLY }))],
  [`${id}-small.svg`, oneLine(logo(app, { small: true, extra: DARK_ONLY }))],
]))

if (process.argv[1] === new URL(import.meta.url).pathname) {
  fs.rmSync(dir, { recursive: true, force: true })
  fs.mkdirSync(dir, { recursive: true })
  for (const [name, svg] of Object.entries(svgs)) fs.writeFileSync(new URL(name, dir), svg)
  // A picture cannot know what is behind it, so these always have the thin edge.
  for (const [id, app] of Object.entries(APPS)) for (const px of [16, 24, 32, 48, 180, 192, 512]) {
    execFileSync('rsvg-convert', ['-w', px, '-h', px, '-o', new URL(`${id}-${px}.png`, dir).pathname], { input: logo(app, { small: px <= 24 }) })
  }
}
