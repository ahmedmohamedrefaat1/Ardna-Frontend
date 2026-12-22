# Screenshots & Visual Presentation Guide

## Current Status

Live headless browser screenshots could not be captured automatically in this workspace because Chrome remote debugging (`DevToolsActivePort`) was not active in the host environment. In accordance with strict engineering honesty, no fabricated or mock screenshots have been added.

## Existing Verified Visual Assets

The application ships with two custom local SVG assets used directly in production:
- [`public/farm-hero.svg`](../public/farm-hero.svg) — Illustrated Nile Delta agricultural hero backdrop rendered on `/`.
- [`public/map-fallback.svg`](../public/map-fallback.svg) — Schematic agricultural parcel fallback rendered behind Leaflet tiles on `/farmer/map`.

## Recommended Capture Checklist (Before GitHub / LinkedIn Publication)

Run `npm run build && npm run start`, open `http://localhost:3000` in Chrome at `1440×900`, and save the following 6 PNG screenshots in this directory:

1. `screenshots/01-homepage.png` — `/` (Hero section + preview card + RTL navbar)
2. `screenshots/02-farm-map.png` — `/farmer/map` (After clicking "جرّب البيانات التجريبية", showing Leaflet map + 4-vertex polygon + feddan/qirat area stats)
3. `screenshots/03-rotation-planner.png` — `/farmer/planner` (Ranked 3-season rotation plans + priority weights sidebar)
4. `screenshots/04-dashboard.png` — `/dashboard` (Farmer workspace with farm summary, saved plan, and recent activities)
5. `screenshots/05-science-lab.png` — `/science` (Recharts temperature & rainfall charts + interactive plan switcher + ETc calculator)
6. `screenshots/06-egypt-atlas.png` — `/atlas` (Interactive 5-region Egypt Agricultural Atlas)

Once saved, embed them in `README.md` under the **Screenshots** section and attach `01-homepage.png`, `02-farm-map.png`, `03-rotation-planner.png`, and `05-science-lab.png` to your LinkedIn project entry.
