# Performance Report — Ardna Frontend

**Date:** December 22, 2026

---

## 1. Optimizations Implemented

1. **Self-Hosted Font Loading (`next/font/google`):**
   - **Before:** `app/globals.css` used a render-blocking `@import url('https://fonts.googleapis.com/css2?family=Cairo:...')`, adding an external DNS/TLS/CSS round-trip on the critical rendering path.
   - **After:** `app/layout.tsx` loads `Cairo` via `next/font/google` with `display: 'swap'`, bundling and self-hosting font assets at build time with zero runtime external font requests and reduced Cumulative Layout Shift (CLS).
2. **Dependency Tree Pruning:**
   - Removed **13 unused direct dependencies** (`@radix-ui/*` ×7, `class-variance-authority`, `clsx`, `date-fns`, `framer-motion`, `tailwind-merge`, `tailwindcss-animate`) and 3 unused scaffold files (`lib/utils.ts`, `tailwind.config.ts`, `components.json`).
   - Reduced installed `node_modules` package count from **405 → 350** (-13.6%), accelerating `npm ci` / CI installs and reducing supply-chain surface.
3. **Leaflet Map Instance Stability:**
   - Replaced the React `key={...}` remount workaround on `<LeafletFarmMap>` with `MapViewportSync` (`useMap().setView()`), avoiding full DOM teardown and Leaflet tile-layer re-initialization whenever the user searches or changes governorates.

---

## 2. Measured Build & Bundle Metrics (Before vs. After)

| Metric | Baseline (`next@15.3.0`) | Final (`next@15.5.31`) | Notes |
| --- | --- | --- | --- |
| Installed npm packages | 405 | **350** | -55 packages pruned |
| Production compile time | 19.0 s | 20.1 s | Includes `next/font/google` self-hosting |
| Static prerendered pages | 19 / 19 | 19 / 19 | Zero dynamic server overhead on core routes |
| Shared First Load JS | 102 kB | 103 kB | Minimal runtime footprint (+1 kB from Next 15.5 runtime) |
| Homepage (`/`) Route Size | 193 B (120 kB FLJS) | **183 B** (121 kB FLJS) | Ultra-lightweight static page |
| Farmer Map (`/farmer/map`) | 5.25 kB (125 kB FLJS) | **5.21 kB** (126 kB FLJS) | Leaflet dynamically loaded client-side (`ssr: false`) |
| Science Lab (`/science`) | 110 kB (230 kB FLJS) | 111 kB (232 kB FLJS) | Recharts isolated strictly to `/science` |

*Note: All numbers are actual measured outputs from `npm ci` and `npm run build` in this workspace.*
