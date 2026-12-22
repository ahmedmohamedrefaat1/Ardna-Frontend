# Implementation Report — Ardna Frontend Transformation

**Date:** December 22, 2026  
**Version:** `0.1.0` → `1.0.0`

---

## Summary of Changes

All modifications preserved existing Arabic RTL design identity, scientific honesty notices, and working farmer/science flows while fixing verified defects, tightening security, pruning dead dependencies, and adding automated testing.

---

## Detailed Change Log

### 1. Layout, Design & Accessibility (`app/globals.css`, `app/layout.tsx`)
- Replaced render-blocking external CSS `@import` for `Cairo` with `next/font/google` (`Cairo`, subsets `arabic` + `latin`, weights `400–800`, `display: 'swap'`, CSS variable `--font-cairo`).
- Fixed `.experience-grid` from `repeat(3, minmax(0, 1fr))` to `repeat(2, minmax(0, 1fr))` to match its 2 rendered cards on `/`.
- Fixed `.season-row` from `repeat(3, 1fr)` to `1fr auto 1fr auto 1fr` on desktop and 1-column vertical stacking with rotated arrows on mobile (`<= 640px`).
- Added `.map-canvas.drawing` crosshair cursor rule and global `:focus-visible` keyboard focus rings.

### 2. Geospatial & Mapping Improvements (`data/mockData.ts`, `components/maps/LeafletFarmMap.tsx`, `app/farmer/map/page.tsx`)
- Corrected North Sinai (`شمال سيناء`) coordinates in `GOVERNORATES` from Ismailia's `[30.5965, 32.2715]` to Al-Arish `[31.1316, 33.7984]`.
- Added `MapViewportSync` in `LeafletFarmMap.tsx` using `useMap().setView(...)` so location searches and governorate changes pan smoothly without remounting Leaflet; removed the `key={...}` remount workaround from `app/farmer/map/page.tsx`.
- Added a dashed `Polyline` preview when 2 vertices are placed before the 3rd vertex forms a closed `Polygon`.

### 3. Localization, Consistency & Interactivity (`data/mockData.ts`, `app/farmer/profile/page.tsx`, `app/farmer/planner/page.tsx`, `app/plan/page.tsx`, `app/notebook/page.tsx`, `app/science/page.tsx`, `app/farmer/page.tsx`)
- Centralized `PRIORITY_LABELS`, `CROP_LABELS`, `IRRIGATION_LABELS`, `WATER_SOURCE_LABELS`, `WATER_AVAILABILITY_LABELS`, and `formatCropLabel()` in `data/mockData.ts`.
- Eliminated raw English key leaks (`water`, `maize`, `surface`, `other:...`) on `/plan`, `/science`, and `/notebook`.
- Added an interactive plan switcher dropdown in `/science` so reviewers can inspect any of the 3 rotation plans' score breakdowns directly.
- Added `Escape` key handler to close the explanation side drawer in `/farmer/planner`.
- Turned the non-interactive breadcrumb `<span>الرئيسية</span>` on `/farmer` into `<Link href="/">`.

### 4. Security, Dependency Hygiene & Testing (`package.json`, `next.config.ts`, `tests/`, `.env.example`)
- Upgraded `next` and `eslint-config-next` from `15.3.0` to `15.5.31` and ran `npm audit fix` (eliminating all critical CVEs).
- Pruned 13 unused direct dependencies (56 total packages removed from `node_modules`) and deleted 3 dead scaffold files (`lib/utils.ts`, `tailwind.config.ts`, `components.json`).
- Removed unused external `images.remotePatterns` from `next.config.ts` and added 4 standard HTTP security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`).
- Added `.env.example` and a 14-test automated suite (`tests/scoring.test.mjs`, `tests/geo.test.mjs`, `tests/data-integrity.test.mjs`, `tests/ts-loader.mjs`) wired to `npm test`.
- Updated relative imports in `lib/scoring.ts`, `lib/geo.ts`, and `data/mockData.ts` so both Next.js and native Node.js test execution resolve them seamlessly.
