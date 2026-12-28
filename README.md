# Kenaf BD — কেনাফ

Offline bilingual (English/বাংলা) guide to **kenaf** (*Hibiscus cannabinus* L.) in
Bangladesh: source-labelled facts, BJRI varieties, a grow-and-retting guide, a
field planner with source-separated yield bands, a harvest log, and a quiz.

Built by the Muse Project Factory, run **#768** (2026-12-28, 09:00 Asia/Dhaka slot).

## Problem

Kenaf is promoted in Bangladesh as a jute companion for marginal land, but its
figures are scattered across BJRI trials, university experiments and secondary
reporting that disagree with each other — national area/production, trial yields
and seed rates are routinely quoted side by side as if they were one series.
Kenaf BD keeps every number attached to its source and shows disagreements
apart instead of merging them.

## Features

- **Guide** — 8 source-labelled fact cards (what kenaf is, area/production with
  the recent secondary figures kept apart from the older DAE series, growing
  districts, BJRI varieties, sowing time, seed rate, retting, uses).
- **Varieties** — 7 searchable/filterable cards: HC-2 (1977), HC-95 (1995),
  BJRI Kenaf-3 (Bot Kenaf), BJRI Kenaf-4 (KE-3), the HC-3 trial line, plus
  mesta and white-jute contrast cards so figures are never mixed.
- **Grow & Ret** — 6 cards: drainage, late-March sowing (2024 BJRI trials),
  stand/thinning, cutting at ~50% flowering, 10–15 day retting in clear water
  above 30 °C, and documented failure points. No pesticide doses.
- **Tools** — field planner (area in hectare/decimal/bigha/acre, seed needed,
  dry-fibre range from a chosen source-labelled yield band, implied dry-stem
  estimate, value at *your* price — no live prices), plant-population
  calculator, and a retting planner with a cold-water warning.
- **Log** — validated localStorage harvest log (sowing → sale), totals, JSON
  export, strict JSON import, typed-`DELETE` erase.
- **Quiz** — 8 bilingual questions with instant marking.
- Full English/বাংলা toggle, responsive (verified at 1280px and 390px),
  zero network requests, works from `file://`.

## Stack

Vanilla HTML/CSS/JS. `js/core.js` is pure logic + data (loadable in browser and
Node); `js/app.js` is the UI. No build step, no dependencies, no secrets.

## Prerequisites

Any modern browser. Node.js only for running the tests.

## Install & run

```bash
git clone https://github.com/fahad3235/kenaf-bd.git
cd kenaf-bd
# open index.html in a browser, or serve it:
python3 -m http.server 8000   # then visit http://localhost:8000
```

## Testing

```bash
node tests/run-tests.js   # 48 unit checks
node tests/smoke.mjs      # 46 headless-Chromium checks @1280+390 (needs the cached Playwright headless shell)
```

See `TEST_RESULTS.md` for the recorded run.

## Deployment

Static site — GitHub Pages from `main` root:
<https://fahad3235.github.io/kenaf-bd/>

## Sources (facts web-verified 2026-12-28)

- Islam, M. (2019). Kenaf (*Hibiscus cannabinus* L., Malvaceae) Research and
  Development Advances in Bangladesh: A Review.
- Asian Journal of Biology 21(11), 2025 — 2024 BJRI regional-station sowing-time
  trials (Kishoreganj, Rangpur), citing BJRI/FAO 2023 for area/production.
- Nasreen, Salim & Paul (2014). Effect of variety and seed rate on the yield of
  kenaf. *Int. J. Sustain. Crop Prod.* 9(1) — BAU trial, Apr–Sep 2011; DAE 2011
  area/bale figures via this paper.
- Innovations in Agriculture 3, 2020 — BJRI germplasm/variety background.
- PROSEA fibre-plants entry (Ahmad & van der Vossen) and the University of
  Wisconsin kenaf bulletin (LeMahieu, Oplinger & Putnam, 1991) — spacing,
  retting, bast share.

## Limitations

- National area/production figures are secondary reporting, not a fresh BBS
  series; they are labelled as such and kept apart from the older DAE series.
- Yield bands are trial/national figures from different years and systems —
  planning estimates, not a promise for any specific field.
- No live prices, no pesticide doses, no medical claims. For pest/disease
  control follow BJRI/DAE local advice.

## Status

See the Muse Project Factory ledger for this run's verified publication record.
