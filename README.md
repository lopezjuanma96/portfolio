# Portfolio

The page with my projects, and the styles they share. It has no build step and no dependencies: `public/` is the website, as it is.

```sh
npm start        # http://127.0.0.1:4173 (the logo sheet is at /chst/)
npm test
npm run icons    # after changing public/chst/logo.js
```

## CHST

*A chest of doers.* The tools whose names end in CH, and the name of the set. In CHST the CH comes first, because it is the chest; in everything inside it, CH comes last.

| | What it is | On top | Repository |
|---|---|---|---|
| LACH | A browser with a folder for each client | Folder flaps | Coming soon |
| WOCH | A dashboard for the working day | Briefcase handle | Coming soon |
| SECH | Finding a product in a photo of a shelf | Camera | Not public yet |

In an app's logo, CH is a dark lower half that never changes, and the coloured upper half has the other two letters and one object. In CHST's own logo, CH is above: it is the lid, and the apps come out from behind it. Echo Party is not part of CHST and keeps its own pixel art.

To add one: an entry in `APPS` in `public/chst/logo.js`, an article in `public/index.html`, its tint in `public/styles/chst.css` and `public/site.css`, and `npm run icons`. The tests say what is missing.

## What is here

| | |
|---|---|
| `public/index.html`, `site.css`, `site.js` | The page |
| `public/styles/tokens.css` | Colours, sizes and focus for any project |
| `public/styles/chst.css` | Fonts and logo animation, only for CHST |
| `public/chst/` | The logos, their icons, and the logo sheet |
| `docs/style.md` | The rules, and which projects follow each |
| `Dockerfile`, `compose.yml`, `deploy/` | What the VPS needs to run it. The steps are in `docs/deploy.md` |
| `courses/python/` | Eight Python notebooks from 2023, in Spanish. Kept as a memory, not on the page |

Projects copy the styles and icons they need. There is no package, so a change here never breaks an app.

## The site before this one

It was made with Docusaurus in 2023 and published with GitHub Pages, which is now off. Its source is in the `dev` branch, and the built pages are in the history of `main`. Nothing here uses it.

## Next

- [ ] Choose an address and publish the page on the VPS: [docs/deploy.md](docs/deploy.md).
- [ ] Use the new icons and `tokens.css` in LACH and WOCH.
- [ ] When LACH and WOCH are public, change "Coming soon" to a link.
- [ ] Maybe a Spanish version. The page is in English for now.
