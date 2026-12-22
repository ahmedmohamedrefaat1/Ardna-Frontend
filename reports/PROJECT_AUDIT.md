# Project Technical Audit Report — Ardna Frontend

**Date:** December 22, 2026  
**Project:** `ardna-frontend` (`Ardna — أرضنا`)  
**Stack:** Next.js 15 (App Router), React 19, TypeScript 5, Leaflet / `react-leaflet`, Recharts, Zustand 5  
**Scope:** Complete source-level, dependency, security, performance, UX/RTL, and geospatial audit.

---

## 1. Executive Summary

Ardna is a well-structured, Arabic-first RTL frontend demonstration platform for multi-season crop rotation planning in Egypt (built for the NASA Space Apps 2026 *Field Shift* challenge). The core 18-route architecture and scientific honesty disclaimers were already implemented, but the audit uncovered **11 security vulnerabilities** (2 critical, 2 high, 7 moderate), **13 unused npm dependencies** (56 unneeded transitive packages), **2 desktop CSS Grid layout defects** on the homepage, **1 geospatial coordinate bug**, **multiple Arabic localization leaks**, **keyboard accessibility gaps**, **zero automated tests**, **render-blocking Google Fonts CSS**, and **missing production documentation (`README.md`, `.env.example`, architecture/deployment docs)**.

All fixable defects were resolved and verified during Phase 3–7.

---

## 2. Verified Audit Findings (Evidence-Based)

| ID | Category | Severity | File / Component | Evidence | Resolution Status |
| --- | --- | --- | --- | --- | --- |
| AUD-01 | Security | **Critical** | `package.json` (`next@15.3.0`, `cross-spawn`) | `npm audit` reported 11 CVEs (2 critical, 2 high, 7 moderate), including Next.js CVE-2025-66478 and Windows `cross-spawn` command injection. | **Fixed** (upgraded to `next@15.5.31`, ran `npm audit fix`; 0 critical CVEs remain) |
| AUD-02 | Security | **Medium** | `next.config.ts` | Unused external `images.remotePatterns` (`unsplash`, `wikimedia`) expanded attack surface; no HTTP security headers configured. | **Fixed** (removed unused `remotePatterns`; added 4 standard security headers) |
| AUD-03 | UI / Layout | **High** | `app/globals.css`, `app/page.tsx` | `.experience-grid` used `repeat(3, 1fr)` for only 2 cards (leaving an empty 3rd column on desktop). `.season-row` used `repeat(3, 1fr)` for 5 children (3 pills + 2 arrows), wrapping the 3rd season onto a second row. | **Fixed** (2-column `.experience-grid`; `1fr auto 1fr auto 1fr` `.season-row` + clean mobile stacking) |
| AUD-04 | Geospatial Data | **Medium** | `data/mockData.ts` | North Sinai (`شمال سيناء`) coordinates `[30.5965, 32.2715]` were a copy-paste duplicate of Ismailia (`الإسماعيلية`). | **Fixed** (updated to Al-Arish `[31.1316, 33.7984]` and covered by automated unit test) |
| AUD-05 | UX / Mapping | **Medium** | `components/maps/LeafletFarmMap.tsx`, `app/farmer/map/page.tsx` | Changing governorate/search remounted the entire Leaflet map via React `key={...}` hack; no polyline preview at 2 vertices; no crosshair cursor in draw mode. | **Fixed** (added `MapViewportSync` using `useMap().setView()`, 2-point dashed `Polyline`, `.drawing` crosshair cursor) |
| AUD-06 | Localization | **Medium** | `app/plan/page.tsx`, `app/science/page.tsx`, `app/notebook/page.tsx` | Raw English keys (`water`, `maize`, `surface`, `other:...`) leaked into Arabic UI copy; `notebook` ignored `onboardingAnswers.previousCrop` before registration. | **Fixed** (centralized Arabic label maps + `formatCropLabel()` in `data/mockData.ts`) |
| AUD-07 | Accessibility | **Medium** | `app/farmer/planner/page.tsx`, `app/farmer/page.tsx`, `app/globals.css` | Explanation side drawer lacked `Escape` key dismissal; `/farmer` breadcrumb "الرئيسية" was a non-clickable `<span>`; no global `:focus-visible` style. | **Fixed** (`Escape` listener, `<Link href="/">`, global `:focus-visible` outline) |
| AUD-08 | Performance / Hygiene | **Medium** | `package.json`, `lib/utils.ts`, `tailwind.config.ts`, `components.json` | 13 unused dependencies (7 `@radix-ui/*`, `framer-motion`, `date-fns`, `cva`, `clsx`, `tailwind-merge`, `tailwindcss-animate`) and 3 dead scaffold files remained despite pure custom CSS architecture. | **Fixed** (pruned 56 packages from dependency tree; removed 3 unused scaffold files) |
| AUD-09 | Performance | **Medium** | `app/globals.css`, `app/layout.tsx` | Render-blocking `@import url('https://fonts.googleapis.com/...')` in `globals.css` caused external font blocking on load. | **Fixed** (migrated to self-hosted `next/font/google` `Cairo`) |
| AUD-10 | Testing | **High** | Workspace root | Zero automated unit or data-integrity tests existed for scoring, geodesic area math, or Egyptian governorate data. | **Fixed** (added 14 automated tests in `tests/` passing via `npm test`) |
| AUD-11 | Documentation | **High** | Workspace root | Missing `README.md`, `.env.example`, architecture docs, and portfolio/deployment guides. | **Fixed** (created complete documentation and reports suite) |
| AUD-12 | Browser QA | **Low/Blocked** | Host Chrome environment | Interactive Chrome DevTools QA could not execute because `DevToolsActivePort` was not active in the host Chrome profile. | **Documented** (verified 21/21 routes via production HTTP + headers smoke test; manual browser checklist provided) |
