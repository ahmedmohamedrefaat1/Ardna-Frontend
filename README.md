# Ardna (أرضنا) — Multi-Season Crop Rotation & Agricultural Decision-Support Platform

**From Earth Observation Context to Clearer Farming Decisions**

Ardna (`أرضنا`, meaning *"Our Land"*) is an Arabic-first, right-to-left (RTL) web application built with **Next.js 15**, **React 19**, **TypeScript**, **Leaflet**, **Recharts**, and **Zustand** for the **NASA Space Apps 2026 — Field Shift: Adapting Farms with NASA Data** challenge. It demonstrates how Earth observation context, farm boundary geometry, farmer priorities, and local field history can be combined into a transparent, multi-season crop rotation planning experience tailored for Egyptian farmers and scientific reviewers.

> **Scientific Transparency Notice:** This repository is a **frontend-only interactive demonstration**. All climate charts, soil context descriptions, and rotation suitability scores use internally consistent illustrative datasets. Live NASA APIs (POWER, GPM IMERG, SMAP), ISRIC SoilGrids endpoints, satellite imagery layers, and laboratory soil measurements are **not** connected. Ardna is not endorsed by NASA, and displayed plans are not certified agronomic prescriptions.

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [Problem Statement & Objectives](#problem-statement--objectives)
3. [Key Features](#key-features)
4. [Technology Stack](#technology-stack)
5. [System Architecture](#system-architecture)
6. [Methodology & Algorithms](#methodology--algorithms)
7. [Visual Assets](#visual-assets)
8. [Project Structure](#project-structure)
9. [Installation & Setup](#installation--setup)
10. [Usage & Demo Walkthrough](#usage--demo-walkthrough)
11. [Testing & Verification](#testing--verification)
12. [Limitations](#limitations)
13. [Future Improvements](#future-improvements)
14. [Documentation & Reports](#documentation--reports)
15. [Author & Attribution](#author--attribution)

---

## Project Overview

Smallholder and mid-size farmers in Egypt face recurring seasonal decisions around water scarcity, soil health, and crop sequencing. Earth observation datasets provide valuable regional context, but raw geospatial indices are difficult to interpret at the field level—and can be misleading when presented without uncertainty or local validation.

Ardna bridges this gap with **two connected experiences sharing one persisted state**:

1. **Farmer Portal (`/farmer`, `/dashboard`, `/plan`, `/notebook`):** A guided, jargon-free Arabic RTL workflow for locating a farm across all 27 Egyptian governorates, drawing approximate boundaries on an interactive Leaflet map with geodesic area calculation, answering four optional farming questions, choosing a seasonal priority, comparing multi-season crop rotations, and tracking farm activities and expenses locally.
2. **Science Lab (`/science`):** A transparent analytical view connected to the same farm and selected plan, illustrating how NASA Earth observation sources (POWER, GPM IMERG, SMAP) and non-NASA soil datasets (ISRIC SoilGrids) map into weighted multi-criteria scores, complete with an interactive $ET_c = K_c \times ET_0$ calculator, Recharts seasonal visualizations, feasibility checks, and explicit separation of score vs. evidence quality.

---

## Problem Statement & Objectives

### Problem Statement
- Seasonal crop selection often focuses on a single season rather than multi-season soil and water trade-offs.
- Agricultural decision tools frequently hide scoring weights, conflate illustrative estimates with measured field data, or present English-only interfaces inaccessible to Egyptian farmers.

### Objectives
- Deliver an intuitive, **Arabic-first RTL** interface tailored to Egyptian agricultural units (**m²**, **feddans**, and **qirats**).
- Provide an interactive **geospatial boundary drawing** tool with accurate spherical geodesic area calculation.
- Implement a transparent **multi-criteria weighted scoring engine** across four explicit farmer priorities (`water`, `soil`, `productivity`, `balanced`) that dynamically recalculates and reorders rotation plans.
- Maintain strict **scientific honesty**: clearly label illustrative data, separate suitability scores from evidence quality, and surface missing local measurements.

---

## Key Features

- **5-Step Guided Farmer Journey:**
  1. **Location Selection (`/farmer`):** Browser geolocation with graceful error fallback, curated selector for all **27 Egyptian governorates** and districts, custom village input, or direct map entry.
  2. **Interactive Boundary Map (`/farmer/map`):** Client-side Leaflet + OpenStreetMap street tiles (with local SVG schematic fallback), click-to-draw polygon vertices, draggable handles, undo/clear controls, and live spherical geodesic area calculation in **m²**, **feddans** ($4{,}200.83\text{ m}^2$), and **qirats** ($1/24$ feddan).
  3. **Farm Profile (`/farmer/profile`):** Expandable data-provenance cards for Climate, Soil, Water & Irrigation, and Crop History showing what is known vs. unmeasured.
  4. **Farming Questionnaire (`/farmer/questions`):** Four optional, skippable steps covering previous crop (including custom input), irrigation method, water source, and seasonal water availability.
  5. **Priority Selection, Planner & Comparison (`/farmer/priorities`, `/farmer/planner`, `/farmer/compare`):** Four weighted priority profiles that dynamically re-rank three 3-season rotation plans, side-by-side plan comparison, and a keyboard-accessible explanation drawer detailing reasons, trade-offs, and missing evidence.
- **Local Demo Account, Dashboard & Notebook (`/farmer/register`, `/dashboard`, `/plan`, `/notebook`):** One-click demo farmer preset ("أحمد — دمنهور"), full `localStorage` persistence via Zustand, saved multi-season timeline, and a 4-tab Farm Notebook (CRUD activities, categorized expenses with totals, seasonal reminders, and crop history).
- **Interactive Science Lab (`/science`):** Recharts seasonal temperature and rainfall charts, interactive plan switcher, live priority weight breakdown, $ET_c = K_c \times ET_0$ crop evapotranspiration calculator, data source provenance cards, and feasibility checklist.
- **Educational Explorers (`/atlas`, `/encyclopedia`, `/encyclopedia/[id]`, `/about`):** Interactive 5-region Egypt Agricultural Atlas and a searchable, filterable 9-crop Encyclopedia with dedicated detail pages.

---

## Technology Stack

| Layer | Technology | Purpose |
| --- | --- | --- |
| **Framework** | Next.js `15.5.31` (App Router) | Static & dynamic routing, production optimization, security headers |
| **UI Library** | React `19.0.0`, TypeScript `5` | Strictly typed component architecture |
| **Typography** | `next/font/google` (`Cairo`) | Self-hosted Arabic + Latin typography with zero render-blocking CSS |
| **State & Persistence** | Zustand `5.0.3` (`persist`) | Shared cross-page state synced to `localStorage` (`ardna-app-state`) |
| **Geospatial Mapping** | Leaflet `1.9.4`, `react-leaflet` `5.0.0` | Interactive polygon drawing, draggable vertices, OpenStreetMap tiles |
| **Data Visualization** | Recharts `2.15.3` | Responsive temperature line charts and rainfall bar charts |
| **Icons & Feedback** | `lucide-react`, `react-hot-toast` | Consistent iconography and RTL toast notifications |
| **Testing & Quality** | Node.js Test Runner (`node:test`), ESLint `9`, TypeScript | Unit tests for scoring, geodesic math, and dataset integrity |

---

## System Architecture

```mermaid
flowchart LR
    U["Farmer / Reviewer (Arabic RTL Browser)"] --> UI["Next.js 15 App Router (18 Routes)"]
    UI --> STORE["Zustand Store + localStorage (ardna-app-state)"]
    UI --> MAP["LeafletFarmMap (Dynamic Client Import, OSM + SVG Fallback)"]
    UI --> CHARTS["Science Lab (Recharts + ETc Calculator)"]
    UI --> GEO["lib/geo.ts (Spherical Excess Area + Feddan/Qirat Conversion)"]
    UI --> SCORE["lib/scoring.ts (Weighted Multi-Criteria Ranking Engine)"]
    GEO --> DATA["data/mockData.ts (27 Governorates, 9 Crops, 3 Rotation Plans)"]
    SCORE --> DATA
    STORE --> DATA
```

For full architectural details, route inventory, and state schemas, see [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

---

## Methodology & Algorithms

### 1. Geodesic Polygon Area (`lib/geo.ts`)
Farm boundary areas are calculated directly from latitude/longitude polygon vertices using the **spherical excess approximation** on Earth's mean radius ($R = 6{,}371{,}008.8\text{ m}$):

$$A = \left|\frac{R^2}{2} \sum_{i=0}^{n-1} (\lambda_{i+1} - \lambda_i)\left(2 + \sin\phi_i + \sin\phi_{i+1}\right)\right|$$

The resulting area in square meters is converted into standard Egyptian agricultural units:
- **Feddans:** $\text{area}_{\text{m}^2} / 4{,}200.83$
- **Qirats:** $\text{feddans} \times 24$

### 2. Multi-Criteria Weighted Scoring (`lib/scoring.ts`)
Each 3-season rotation plan carries illustrative sub-scores ($0\text{–}100$) for **Water**, **Soil**, and **Productivity**. Normalized priority weights ($\sum w = 1.0$) compute the composite comparison index:

$$\text{Score}(p, g) = \text{round}\left(S_{\text{water}} w_{\text{water}} + S_{\text{soil}} w_{\text{soil}} + S_{\text{prod}} w_{\text{prod}}\right)$$

| Priority (`g`) | Water Weight | Soil Weight | Productivity Weight | Top-Ranked Plan (Illustrative) |
| --- | --- | --- | --- | --- |
| **Water Conservation (`water`)** | 55% | 25% | 20% | Plan A — `80/100` |
| **Soil Health (`soil`)** | 25% | 55% | 20% | Plan B — `81/100` |
| **High Productivity (`productivity`)** | 20% | 20% | 60% | Plan C — `80/100` |
| **Balanced (`balanced`)** | 33% | 33% | 34% | Plan B — `77/100` |

---

## Visual Assets

Ardna uses lightweight, custom local SVG assets so key visuals render cleanly even offline:
- [public/farm-hero.svg](public/farm-hero.svg) — Illustrated Nile Delta agricultural hero backdrop.
- [public/map-fallback.svg](public/map-fallback.svg) — Schematic agricultural parcel fallback background when map tiles are offline.

See [screenshots/README.md](screenshots/README.md) for the live screenshot capture guide.

---

## Project Structure

```text
Ardna-Frontend-main/
├── app/                          # Next.js 15 App Router pages (18 routes)
│   ├── about/                    # Mission, NASA Space Apps context, disclaimers
│   ├── atlas/                    # 5-region interactive Egypt Agricultural Atlas
│   ├── dashboard/                # Farmer workspace & local demo summary
│   ├── encyclopedia/             # Searchable 9-crop library + [id] detail pages
│   ├── farmer/                   # 5-step guided farmer journey (map, profile, questions, priorities, planner, compare, register)
│   ├── notebook/                 # 4-tab farm activities, expenses, calendar, history
│   ├── plan/                     # Saved multi-season crop rotation timeline
│   ├── science/                  # Science Lab, Recharts visuals, ETc calculator
│   ├── globals.css               # Custom Arabic RTL design system & responsive layouts
│   ├── layout.tsx                # Root RTL layout with self-hosted Cairo font & Toaster
│   └── page.tsx                  # Landing page
├── components/
│   ├── maps/LeafletFarmMap.tsx   # Client-only interactive Leaflet map component
│   ├── Navbar.tsx                # Sticky RTL navigation bar & mobile drawer
│   └── PageLayout.tsx            # Shared page shell & scientific disclaimer footer
├── data/
│   ├── mockData.ts               # 27 governorates, 9 crops, 3 rotation plans, Arabic label maps
│   └── types.ts                  # Core TypeScript domain interfaces
├── lib/
│   ├── geo.ts                    # Spherical geodesic area, centroid, feddan/qirat formatters
│   └── scoring.ts                # Priority-weighted rotation scoring & ranking engine
├── store/
│   └── useAppStore.ts            # Zustand store with localStorage persistence
├── public/                       # Local SVG hero & map fallback illustrations
├── tests/                        # Node.js automated unit & data-integrity test suite (14 tests)
├── docs/                         # Architecture, deployment, GitHub/LinkedIn, interview guides
├── reports/                      # Audit, implementation, testing, security, performance, delivery reports
├── screenshots/                  # Screenshot capture guide & visual presentation notes
├── .env.example                  # Documented environment placeholder (no secrets required)
├── next.config.ts                # Security headers configuration
└── package.json                  # Lean, audited dependencies and scripts
```

---

## Installation & Setup

### Prerequisites
- **Node.js** `20.x` or newer (verified on Node `v26.9.0`)
- **npm** `10.x` or newer

### Local Setup

```bash
# 1. Install dependencies
npm install

# 2. (Optional) Copy environment template — no API keys are required for the demo
cp .env.example .env.local

# 3. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build & Start

```bash
npm run build
npm run start
```

---

## Usage & Demo Walkthrough

1. **Quick Demo:** Click **"جرّب البيانات التجريبية"** (*Try Demo Data*) in the top navigation bar to load Ahmed's illustrative ~3.98-feddan farm near Damanhour, Beheira, complete with a saved rotation plan, sample activity, and sample expense.
2. **Custom Farm Journey:** Click **"ابدأ بأرضك"** (*Start With Your Land*), choose any of the 27 Egyptian governorates, draw a polygon on the Leaflet map, confirm the calculated feddan/qirat area, answer or skip the 4 farming questions, select a priority, compare plans, and save locally.
3. **Scientific Inspection:** Visit **المختبر العلمي** (`/science`) to switch between plans and priorities, inspect weighted score breakdowns, and experiment with the $ET_c = K_c \times ET_0$ calculator.

---

## Testing & Verification

Run all automated quality checks:

```bash
# TypeScript strict type-checking
npm run typecheck

# ESLint validation
npm run lint

# Automated unit & data-integrity test suite (14 tests)
npm test

# Production build verification
npm run build
```

All 14 unit tests (`tests/scoring.test.mjs`, `tests/geo.test.mjs`, `tests/data-integrity.test.mjs`), strict TypeScript checks, ESLint checks, production build (19/19 static pages + dynamic route), and HTTP 200 / security header verification across all 21 routes & assets pass cleanly. See [reports/TESTING_REPORT.md](reports/TESTING_REPORT.md) for full outputs.

---

## Limitations

- **No Live External APIs:** NASA POWER, GPM IMERG, SMAP, and ISRIC SoilGrids are documented as target integrations, not live data feeds.
- **Street Tiles Only:** Satellite imagery is not configured; Leaflet uses OpenStreetMap street tiles with a local SVG fallback and clear UI notices.
- **Local-Only Persistence:** Farmer profiles, activities, expenses, and plans are stored in browser `localStorage` without backend authentication or cloud sync.
- **Arabic-Only UI:** The interface is currently Arabic RTL only without an English language toggle.
- **Manual Browser Visual QA Pending:** Automated Chrome DevTools browser verification was blocked in the headless build environment (`DevToolsActivePort` unavailable); see [reports/TESTING_REPORT.md](reports/TESTING_REPORT.md).

---

## Future Improvements

- Connect backend proxy services for live NASA POWER climatology, GPM IMERG rainfall, and ISRIC SoilGrids data with explicit uncertainty bands.
- Add optional satellite/imagery basemap layers with proper licensing.
- Integrate bilingual Arabic/English switching (`next-intl`) and PWA offline support for rural connectivity.
- Add Playwright end-to-end browser tests in CI to automate visual RTL and `localStorage` regression checks.

---

## Documentation & Reports

- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) — Architecture, routing, state management, and algorithms
- [docs/DEPLOYMENT_GUIDE.md](docs/DEPLOYMENT_GUIDE.md) — Local, Vercel, and production deployment guide
- [reports/PROJECT_AUDIT.md](reports/PROJECT_AUDIT.md) — Comprehensive technical audit
- [reports/IMPLEMENTATION_REPORT.md](reports/IMPLEMENTATION_REPORT.md) — Log of all defects fixed and improvements made
- [reports/TESTING_REPORT.md](reports/TESTING_REPORT.md) — Unit, build, and HTTP verification results
- [reports/SECURITY_REVIEW.md](reports/SECURITY_REVIEW.md) — Dependency CVE remediation and header hardening
- [reports/PERFORMANCE_REPORT.md](reports/PERFORMANCE_REPORT.md) — Bundle sizes, dependency pruning, and font optimization
- [reports/FINAL_DELIVERY_REPORT.md](reports/FINAL_DELIVERY_REPORT.md) — Final quality gates and delivery summary

---

## Author & Attribution

**Prepared for Portfolio Publication by:**
- **Ahmed Mohamed Refaat**
- GitHub: [https://github.com/ahmedmohamedrefaat1](https://github.com/ahmedmohamedrefaat1)
- LinkedIn: [https://www.linkedin.com/in/ahmedmohamedrefaat1/](https://www.linkedin.com/in/ahmedmohamedrefaat1/)

*Built in the context of the NASA Space Apps Challenge 2026 — Field Shift: Adapting Farms with NASA Data. Not affiliated with or endorsed by NASA.*
