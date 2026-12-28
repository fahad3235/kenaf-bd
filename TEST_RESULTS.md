# Test results — kenaf-bd (run #768)

Run locally on 2026-12-28 before publication.

- Unit: `node tests/run-tests.js` — **48 passed, 0 failed**
  (data integrity/bilingual sourcing, area conversion, planner bands kept apart,
  validation rejections, plant population 25x10 cm = 400,000/ha, retting
  warm/cold boundary, log validation/totals/strict import).
- Smoke: `node tests/smoke.mjs` — **46/46 passed** in headless Chromium at
  1280px and 390px (tabs, fact/variety/grow cards, filters + empty state,
  planner/population/retting outputs, invalid-input errors, log persistence +
  rejection, quiz marking, Bangla toggle, 0 page errors, 0 network requests).
  One repair cycle: number grouping switched from en-IN (2,16,000) to en-US
  (216,000) for consistency with earlier factory builds; smoke re-run green.
