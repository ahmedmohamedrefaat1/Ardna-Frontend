# Technical Interview Preparation — Ardna Frontend

This guide prepares **Ahmed Mohamed Refaat** to explain and defend every architectural, algorithmic, geospatial, security, and product decision in **Ardna (`ardna-frontend`)**.

---

## 1. Architecture & System Design

**Q1: Walk me through Ardna's architecture and why you chose a client-centric Next.js App Router setup.**  
**Model Answer:** Ardna is a frontend-only agricultural decision-support demonstration built on Next.js 15 App Router with 18 routes (19 static prerendered pages + 1 dynamic crop detail route `/encyclopedia/[id]`). Because the project's goal is an accessible, zero-backend demo that connects a 5-step Farmer Journey directly to an analytical Science Lab, all shared state lives in a single Zustand store (`store/useAppStore.ts`) persisted to `localStorage` (`ardna-app-state`). Pure domain logic—geodesic area calculation (`lib/geo.ts`) and priority-weighted scoring (`lib/scoring.ts`)—is isolated from React components so it can be unit-tested independently in Node.js.

**Q2: How do you prevent React hydration mismatches when persisting state to `localStorage` with Zustand in Next.js?**  
**Model Answer:** Server-rendered HTML doesn't have access to `localStorage`, so rendering user-specific UI on the first client pass causes hydration mismatches. In `store/useAppStore.ts`, we track an unpersisted `hasHydrated` flag (excluded via `partialize`) that flips to `true` inside `onRehydrateStorage`. Components like `Navbar.tsx` check `hasHydrated && isLoggedIn && farmer` before rendering the logged-in demo profile header.

---

## 2. Geospatial & Mathematical Implementation

**Q3: How is farm area calculated from drawn Leaflet polygons, and how accurate is it?**  
**Model Answer:** `calculatePolygonArea()` in `lib/geo.ts` computes the spherical excess area on Earth's mean radius ($R = 6{,}371{,}008.8\text{ m}$) from `[lat, lng]` vertices:
`Math.abs((sum * R^2) / 2)` where each edge contributes `Δλ * (2 + sin(φ_i) + sin(φ_{i+1}))`. It returns `0` for fewer than 3 vertices. We then convert square meters into Egyptian **feddans** (`area / 4200.83`) and **qirats** (`feddans * 24`). For a typical smallholder parcel (like the ~16,740 m² / 3.98-feddan demo polygon near Damanhour), the spherical approximation is very close to ellipsoidal WGS84 area, and the UI explicitly labels it as an approximate planning estimate, not a cadastral land survey.

**Q4: Why is `LeafletFarmMap` loaded with `next/dynamic(..., { ssr: false })`, and how did you handle dynamic map re-centering?**  
**Model Answer:** Leaflet references `window` and `document` at module evaluation time, which throws during Next.js SSR. Dynamic import with `ssr: false` keeps Leaflet strictly client-side and isolates its bundle to `/farmer/map`. Additionally, `react-leaflet`'s `<MapContainer center={...}>` prop is immutable after mount. Instead of remounting the entire map with a React `key` (which causes flicker and tile reloads), we implemented a `MapViewportSync` child component using `useMap().setView(center, map.getZoom(), { animate: true })`.

---

## 3. Algorithms & Scientific Transparency

**Q5: How does the multi-criteria rotation scoring engine work, and how do you guarantee reproducibility?**  
**Model Answer:** `lib/scoring.ts` defines `calculateScore(plan, priority)` as a deterministic weighted sum over three illustrative dimensions (`water`, `soil`, `productivity`) using normalized weights (`PRIORITY_WEIGHTS`) that always sum to `1.0` (verified by unit tests):
- `water`: 55% / 25% / 20% → ranks Plan A first (`80`)
- `soil`: 25% / 55% / 20% → ranks Plan B first (`81`)
- `productivity`: 20% / 20% / 60% → ranks Plan C first (`80`)
- `balanced`: 33% / 33% / 34% → ranks Plan B first (`77`)
Critically, the UI separates this comparison score from **evidence quality**, explicitly noting that lab soil tests, local water availability, and live NASA data are not connected.

---

## 4. Security, Performance & Engineering Hygiene

**Q6: What concrete security and performance improvements did you make during production hardening?**  
**Model Answer:**
- **Security:** Upgraded Next.js from `15.3.0` to `15.5.31` and ran `npm audit fix`, reducing vulnerabilities from 11 (2 critical, 2 high) to 0 critical (only 2 low-risk build-time transitive `postcss` advisories remain). Removed unused external `images.remotePatterns` from `next.config.ts` and added 4 HTTP security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`), verified live against `next start`.
- **Performance:** Replaced the render-blocking Google Fonts CSS `@import` with build-time self-hosted `next/font/google` (`Cairo`), pruned 13 unused direct dependencies (55 packages removed from `node_modules`), and removed 3 dead scaffold files.
- **Testing:** Built a zero-dependency 14-test Node.js test suite (`npm test`) using `node:test` and a lightweight ESM hook (`tests/ts-loader.mjs`) to verify scoring, geodesic math, and all 27 Egyptian governorates (catching a duplicate coordinate bug in North Sinai).

---

## 5. Honest Limitations & Future Roadmap

**Q7: What are the main limitations today, and how would you evolve Ardna into a full-stack production system?**  
**Model Answer:** Today, Ardna has no backend, no live NASA/SoilGrids API integration, no satellite basemap, no authentication, and Arabic-only UI. To take it to production, I would:
1. Introduce a backend API (or Next.js Route Handlers with caching) proxying NASA POWER climatology, GPM IMERG rainfall, and ISRIC SoilGrids v2.0 with explicit spatial resolution and uncertainty metadata.
2. Persist farms and seasonal logs in PostgreSQL + PostGIS so polygon queries and regional analytics scale properly.
3. Add Playwright E2E tests in CI to automate visual RTL checks and `localStorage`/database persistence verification.
