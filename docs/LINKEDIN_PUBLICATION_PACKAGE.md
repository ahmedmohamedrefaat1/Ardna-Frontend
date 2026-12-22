# LinkedIn Publication Package — Ardna Frontend

**Target Profile:** https://www.linkedin.com/in/ahmedmohamedrefaat1/  
**Status:** Copy-paste ready (nothing published to LinkedIn without explicit authorization).

---

## 1. Project Title

**Ardna (أرضنا) — Arabic-First Multi-Season Crop Rotation & Agricultural Decision-Support Platform**

---

## 2. Project Description (Copy-Paste Ready for LinkedIn Projects Section)

Ardna is an Arabic-first, right-to-left (RTL) web application built with Next.js 15, React 19, TypeScript, Leaflet, Recharts, and Zustand for the NASA Space Apps 2026 "Field Shift: Adapting Farms with NASA Data" challenge.

It bridges Earth observation context and practical multi-season farm planning for Egyptian farmers through two connected experiences sharing one persisted client state:
• Guided Farmer Portal: Location selection across all 27 Egyptian governorates, interactive Leaflet polygon drawing with spherical geodesic area calculation in m², feddans, and qirats, a 4-step farming questionnaire, 4-priority weighted crop rotation ranking (Water Conservation, Soil Health, High Productivity, Balanced), side-by-side plan comparison, local dashboard, and a 4-tab Farm Notebook.
• Transparent Science Lab: Recharts seasonal climate visualizations, an interactive ETc = Kc × ET0 calculator, live priority weight breakdowns, and explicit separation of illustrative suitability scores from evidence quality and unmeasured field variables.

Engineering highlights: upgraded and hardened on Next.js 15.5.31 (0 critical CVEs, HTTP security headers), self-hosted Arabic typography via next/font/google, pruned 55 unused dependencies, and verified with a 14-test automated Node.js unit/integrity suite covering geodesic math, weighted scoring, and governorate datasets. (Frontend-only demonstration using clearly labeled illustrative data; not endorsed by NASA.)

---

## 3. Skills

- Next.js
- React.js
- TypeScript
- Geospatial Web Mapping (Leaflet)
- Data Visualization (Recharts)
- State Management (Zustand)
- Frontend Architecture
- RTL & Arabic UI/UX Design
- Web Security Hardening
- Automated Testing

---

## 4. Project Link

`https://github.com/ahmedmohamedrefaat1/ardna-frontend`

---

## 5. Recommended Media

Attach 3–4 real screenshots captured from the running app (see `screenshots/README.md`):
1. `01-homepage.png` — Arabic RTL Hero & Farm Preview Card
2. `02-farm-map.png` — Interactive Leaflet Boundary Drawing & Feddan/Qirat Calculator
3. `03-rotation-planner.png` — Priority-Weighted Multi-Season Rotation Planner
4. `05-science-lab.png` — Science Lab (Recharts Climate Visuals + ETc Calculator + Score Breakdown)

---

## 6. LinkedIn Announcement Post (Copy-Paste Ready)

Most agricultural tools either speak only to data scientists—or hide how recommendations are calculated behind a black box.

I recently worked on finalizing **Ardna (أرضنا)**, an Arabic-first, RTL agricultural decision-support frontend built in the context of the NASA Space Apps 2026 *Field Shift* challenge.

**The Problem:**
Smallholder farmers make multi-season crop decisions under real water and soil constraints, yet raw climate and geospatial indicators rarely translate into clear trade-offs—and too many prototypes present illustrative numbers as measured truth.

**What Ardna Implements:**
- **Interactive Geospatial Mapping (`/farmer/map`):** Draw and adjust farm boundaries on Leaflet/OpenStreetMap with real-time spherical geodesic area calculation converted directly into Egyptian **feddans**, **qirats**, and **m²**.
- **Priority-Driven Rotation Planning (`/farmer/planner`):** Compare 3-season crop rotations across four explicit priorities (Water Conservation, Soil Health, High Productivity, and Balanced), with transparent normalized weights, side-by-side comparisons, and plain-Arabic explanations of trade-offs and missing evidence.
- **Connected Science Lab (`/science`):** Links directly to the farmer's selected land and plan, featuring Recharts visualizations, an interactive `ETc = Kc × ET0` calculator, and an explicit separation between comparison scores and data provenance.
- **Local Farm Workspace (`/dashboard`, `/notebook`):** Persists farm boundaries, saved plans, field activities, and categorized expenses locally via Zustand.

**Engineering & Verification Highlights:**
- Built with **Next.js 15.5**, **React 19**, **TypeScript**, **Leaflet**, **Recharts**, and **Zustand**.
- Eliminated critical dependency CVEs, configured HTTP security headers (`X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`), self-hosted the `Cairo` Arabic font with `next/font/google`, and pruned 55 unused packages.
- Verified core geodesic math, priority-weighted ranking, and all 27 Egyptian governorates with an automated unit test suite (`14/14` passing), strict TypeScript checks, ESLint, and production builds across all 18 routes.

**Important Transparency Note:**
Ardna is currently a frontend-only demonstration using clearly labeled illustrative data—live NASA APIs and lab soil measurements are not connected yet, and it is not endorsed by NASA.

**Key Takeaway:**
Building trustworthy decision-support software isn't just about charts and maps—it's about making assumptions, weights, and missing data impossible to miss.

Explore the code and documentation here:
https://github.com/ahmedmohamedrefaat1/ardna-frontend

#NextJS #TypeScript #React #AgriTech #Geospatial #Leaflet #FrontendEngineering #ArabicUX #SoftwareEngineering #NASASpaceApps
