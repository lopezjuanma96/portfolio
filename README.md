# Portfolio

The page with my projects, and the styles they share. It has no build step and no dependencies: `public/` is the website, as it is.

```sh
npm start        # http://127.0.0.1:4173 (the logo sheet is at /chest/)
npm test
npm run icons    # after changing public/chest/logo.js
```

## The Chest

The tools whose names end in CH. "The Chest" is a working name: a chest holds tools, and it starts with CH.

| | What it is | On top | Repository |
|---|---|---|---|
| LACH | A browser with a folder for each client | Folder flaps | lach-browser |
| WOCH | A dashboard for the working day | Briefcase handle | woch-hub |
| SECH | Finding a product in a photo of a shelf | Magnifying glass, a proposal | Not created yet |

Their logo is always the same: CH on a dark block that never changes, and a coloured half on top with the other two letters and one object sticking out. Echo Party is not part of the Chest and keeps its own pixel art.

To add one: an entry in `APPS` in `public/chest/logo.js`, an article in `public/index.html`, its tint in `public/styles/chest.css` and `public/site.css`, and `npm run icons`. The tests say what is missing.

## What is here

| | |
|---|---|
| `public/index.html`, `site.css`, `site.js` | The page |
| `public/styles/tokens.css` | Colours, sizes and focus for any project |
| `public/styles/chest.css` | Fonts and logo animation, only for the Chest |
| `public/chest/` | The logos, their icons, and the logo sheet |
| `docs/style.md` | The rules, and which projects follow each |
| `courses/python/` | Eight notebooks from 2023, not on the page yet |

Projects copy the styles and icons they need. There is no package, so a change here never breaks an app.

## The site before this one

It was made with Docusaurus in 2023. Its source is in the `dev` branch and the built pages are in `main`, which GitHub Pages still publishes.

## Next

- [ ] Decide where it is published: the VPS (`docs/apps.md` in vps-ops explains how to add an app), GitHub Pages, or both.
- [ ] Take the old site down or redirect it.
- [ ] Decide what the course becomes. Notebooks 02 to 09 are written; the rest were empty. In 06, the image `seq_vs_nonseq.gif` was already missing.
- [ ] Decide between English, Spanish or both. The old site had both.
- [ ] Use the new icons and `tokens.css` in LACH and WOCH.
- [ ] Settle on SECH's object and colour, and on the name of the Chest.
