# Angka Nusantara

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/idrfxvdr/angka-nusantara/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/idrfxvdr/angka-nusantara/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

An original national statistics site for Indonesia: overview, population (trend, pyramid, 38-province table), economy, labour, society, a region explorer and a sources page with in-browser CSV downloads. Static files under `app/`, no build step, no network request, works on desktop and phone.

| Path | What it is |
|---|---|
| `app/` | the site (hash router, inline SVG charts, one data module per topic) |
| `screenshots/` | 4 real renders taken with `tools/shots.mjs` |
| `main.ts` | copies `app/` and `screenshots/` to the output and writes `dossier.json` |
| `NOTES.md` | build notes and measured sizes |

Run locally: `npx serve app` (or any static server). License: MIT.
