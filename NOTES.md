# Angka Nusantara — build notes

An original national statistics site for Indonesia. Static files under `app/`, no build step, no network.

## Done
- Shell: `app/index.html`, `app/style.css` (warm paper / deep teal / terracotta / gold, system type), `app/main.js` hash router with `import()` per page.
- `app/charts.js`: line, bar (incl. negative values), 100% stacked bar, population pyramid — inline SVG with `<title>`/aria labels, axes and value labels.
- `app/ui.js`: escaping, number formatting, stat cards, section/page heads, meters.
- Data modules (one per topic): `app/data/population.js`, `economy.js`, `labour.js`, `society.js`, `regions.js` (38 provinces), `sources.js` (dataset register + CSV builders).
- Pages: `app/pages/overview.js`, `population.js` (trend, pyramid, urban share, sortable/searchable 38-province table), `economy.js`, `labour.js`, `society.js`, `regions.js` (picker + detail vs national), `sources.js` (per-dataset CSV download built in-browser).
- `tools/shots.mjs`: tiny static server + Playwright/Chromium; 4 JPEGs; smoke-tests every route at 1280 and 390 px; fails on negative-height rects, horizontal overflow, missing h1.

## True outputs
- First load: 3 files, 18,084 raw / 5,695 gzip-9 bytes (index.html, style.css, main.js).
- Later by `import()`: 15 files, 20,272 gzip-9 bytes. Whole app: 19 files, 76,725 bytes.
- Screenshots (all < 256 KiB):
  - 1-overview.jpg 1280x800 — 145,034 bytes
  - 2-population.jpg 1280x800 — 102,951 bytes
  - 3-region.jpg 1280x800 — 98,661 bytes
  - 4-phone.jpg 390x844 — 55,845 bytes
- `MAKEFUN_OUTPUT_DIR=out node main.ts` writes `out/app`, `out/screenshots`, `out/dossier.json` (602,971 bytes).
- `makefun check` (worktree): only `transcripts_present` fails (no transcripts uploaded locally); all site/gate rows pass.

## Next
- Keep screenshots fresh after any visual change (`node tools/shots.mjs`), then rebuild `out/` and commit.
- Possible polish: compact overview hero so charts peek above the 800 px fold; per-card sparklines.

## Commits
- `9d3be65` shell, charts, data and all seven pages (initial)
- `78d8963` charts: fit axis ranges; verify all routes and CSV downloads
- `db5d2be` compact overview so all headline cards fit the cover; final screenshots
- (next) rewrite `main.ts` in the agent's own words so the entrypoint holds authored lines