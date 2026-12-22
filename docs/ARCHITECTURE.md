# Ardna — System Architecture & Technical Documentation

## 1. Architectural Overview

Ardna (`ardna-frontend`) is a client-centric **Next.js 15 App Router** application designed for Arabic-first, right-to-left (RTL) agricultural decision support. All state persistence, geospatial area computation, and multi-criteria rotation scoring execute deterministically on the client without requiring a backend database or external API credentials.

```mermaid
flowchart TD
    subgraph Client["Browser Client (Arabic RTL)"]
        direction TB
        LAYOUT["app/layout.tsx (Cairo Font + Toaster)"]
        SHELL["components/PageLayout.tsx + Navbar.tsx"]
        ROUTES["App Router Pages (18 Routes)"]
        STORE["store/useAppStore.ts (Zustand + localStorage)"]
        LEAFLET["components/maps/LeafletFarmMap.tsx (ssr: false)"]
        RECHARTS["app/science/page.tsx (Recharts Visualizations)"]
    end

    subgraph Domain["Pure TypeScript Domain Layer"]
        GEO["lib/geo.ts (Spherical Geodesic Area)"]
        SCORING["lib/scoring.ts (Weighted Multi-Criteria Engine)"]
        DATA["data/mockData.ts + data/types.ts"]
    end

    LAYOUT --> SHELL --> ROUTES
    ROUTES --> STORE
    ROUTES --> LEAFLET
    ROUTES --> RECHARTS
    ROUTES --> GEO
    ROUTES --> SCORING
    GEO --> DATA
    SCORING --> DATA
    STORE --> DATA
```

---

## 2. Route Architecture

| Route | Rendering | Domain Role |
| --- | --- | --- |
| `/` | Static (`○`) | Marketing & narrative landing page introducing the Farmer Portal and Science Lab |
| `/farmer` | Static (`○`) | Step 1: Location selection (GPS, 27 governorates + districts, custom locality, direct map) |
| `/farmer/map` | Static (`○`) | Step 2: Interactive Leaflet polygon drawing & geodesic area calculation |
| `/farmer/profile` | Static (`○`) | Step 3a: Farm profile card with expandable provenance details |
| `/farmer/questions` | Static (`○`) | Step 3b: 4-step optional farming questionnaire |
| `/farmer/priorities` | Static (`○`) | Step 4: Four-goal priority selector (`water`, `soil`, `productivity`, `balanced`) |
| `/farmer/planner` | Static (`○`) | Step 5: Ranked 3-season rotation plans + keyboard-accessible explanation drawer |
| `/farmer/compare` | Static (`○`) | Side-by-side comparison of two selected rotation plans |
| `/farmer/register` | Static (`○`) | Local-only demo profile persistence (no password or backend auth) |
| `/dashboard` | Static (`○`) | Farmer workspace displaying farm summary, saved plan, recent activities, and demo reset |
| `/plan` | Static (`○`) | Detailed 3-season timeline for the saved rotation plan |
| `/notebook` | Static (`○`) | 4-tab farm log: Activities (CRUD), Expenses (CRUD + totals), Calendar, Crop History |
| `/science` | Static (`○`) | Interactive Science Lab: Recharts charts, plan switcher, $ET_c$ calculator, score breakdown |
| `/atlas` | Static (`○`) | Interactive 5-region Egypt Agricultural Atlas |
| `/encyclopedia` | Static (`○`) | Searchable & category-filterable 9-crop reference library |
| `/encyclopedia/[id]` | Dynamic (`ƒ`) | Dedicated educational detail page for each crop |
| `/about` | Static (`○`) | Mission, NASA Space Apps 2026 context, and non-endorsement notice |

---

## 3. State Management & Persistence (`store/useAppStore.ts`)

Ardna uses **Zustand 5** with the `persist` middleware writing to `localStorage` under the key `ardna-app-state`.

### Key State Slices
- **Session & Hydration:** `isLoggedIn`, `hasHydrated` (prevents SSR/client hydration mismatches in `Navbar`), `farmer`.
- **Onboarding & Geospatial State:** `onboardingLocation`, `draftPolygon`, `onboardingFarm`, `onboardingAnswers`, `onboardingStep`.
- **Planning State:** `selectedPlanId`, `comparisonPlanIds`.
- **Farm Notebook:** `activities[]`, `expenses[]`.

### Hydration Safety
`hasHydrated` is excluded from `partialize` and flipped to `true` in `onRehydrateStorage`. Components such as `Navbar` wait for `hasHydrated` before rendering authenticated demo actions, avoiding React hydration mismatches.

---

## 4. Geospatial Engine (`lib/geo.ts` & `LeafletFarmMap.tsx`)

- **Dynamic SSR Exclusion:** Leaflet touches `window` and `document` on import, so `app/farmer/map/page.tsx` loads `LeafletFarmMap` via `next/dynamic(..., { ssr: false })`.
- **Smooth Viewport Sync:** `MapViewportSync` uses `useMap().setView(center, map.getZoom(), { animate: true })` to pan smoothly when the user searches or selects a new governorate without destroying and remounting the Leaflet instance.
- **Geodesic Area:** Uses the spherical excess formula over WGS84 mean radius ($6{,}371{,}008.8\text{ m}$), converting $\text{m}^2$ into Egyptian **feddans** ($4{,}200.83\text{ m}^2$) and **qirats** ($24$ qirats per feddan).

---

## 5. Multi-Criteria Scoring Engine (`lib/scoring.ts`)

`calculateScore(plan, priority)` computes a rounded weighted sum over three illustrative dimensions (`water`, `soil`, `productivity`) using normalized weights from `PRIORITY_WEIGHTS`. `rankPlans(plans, priority)` returns a new sorted array with 1-based `rank` values without mutating the source dataset.

---

## 6. Security & Performance Design

- **Self-Hosted Fonts:** `next/font/google` downloads and self-hosts `Cairo` at build time, removing render-blocking external CSS `@import` requests.
- **HTTP Security Headers (`next.config.ts`):** Applies `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, and `Permissions-Policy: camera=(), microphone=()` to all routes.
- **Zero Secrets / Zero Backend Surface:** No API keys, credentials, or server actions exist in the application.
