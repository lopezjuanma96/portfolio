# Portfolio

A static page and the styles shared by the projects. README.md explains the parts, and docs/style.md the rules.

- `public/` is what gets published. No build step, no framework, no dependencies, nothing loaded from other sites.
- This repository is public. LACH, WOCH and SECH are not yet: do not add their code, addresses, clients or screenshots with real data.
- Do not deploy, or push to `main`, without being asked. A push does not deploy by itself: docs/deploy.md has the steps.
- `public/chst/icons` and `letters.js` are generated. Change `logo.js` and run `npm run icons`.
- `npm test` must pass. If the page changed, look at it in light, dark and at 390 px wide.
- Say only what is true today about each project. Check its README first.
- The page is in English. The notebooks in `courses/` stay as they are and off the page.
