# Shape Rider Touch — build 41

A phone-first, landscape, two-thumb freestyle trick game. One self-contained file: open `index.html` in a browser.

Handoff plan: https://claude.ai/artifact/PsBE9bRx5D4zvfbH3Hiajs
Live build: https://claude.ai/artifact/SPa58EPEMkkfi4vWFedNQz

## Layout

- `index.html` — the whole game. The simulation sits between `//SIM-START` and `//SIM-END`; add-ons sit between `//PACK-START` and `//PACK-END`.
- `tests/` — scripted riders and checks. Run them from this folder, e.g. `node tests/test5.js skilled`.

## Running the tests

Node 18 or newer. The `play*.js` scripts also need Playwright:

```
npm i playwright
npx playwright install chromium
```

Quick check before publishing a build:

```
node tests/test5.js idle
node tests/test5.js clumsy
node tests/test5.js random
node tests/test5.js skilled
node tests/bench.js
node tests/playX.js
node tests/rest1.js 300
node tests/playG.js sword
```

A pass is `falls 0` for every rider, `all cards pass` from the bench, and `errors []` from playX. Some results vary run to run because rail balance uses true chance, so run twice before trusting a change.

## Putting it on GitHub Pages

1. Make a repository and upload `index.html`, this README and the `tests` folder.
2. Settings → Pages → deploy from the main branch, root folder.
3. The game is then playable at the Pages address on any phone.
