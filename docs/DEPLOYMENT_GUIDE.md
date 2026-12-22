# Ardna — Deployment Guide

## 1. Local Development

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`.

## 2. Production Build & Verification

Before deploying, run the full verification checklist:

```bash
npm run typecheck
npm run lint
npm test
npm run build
npm run start
```

> **Build-Time Note:** `next/font/google` fetches the `Cairo` font files from Google Fonts during `npm run build` and bundles them locally. The build environment therefore requires outbound HTTPS access to `fonts.googleapis.com` and `fonts.gstatic.com`. Once built, the runtime serves fonts locally with zero external font requests.

## 3. Deploying to Vercel (Recommended)

1. Push the repository to GitHub (`https://github.com/ahmedmohamedrefaat1/ardna-frontend`).
2. Import the repository in [Vercel](https://vercel.com/new).
3. Keep the default Next.js settings:
   - **Framework Preset:** Next.js
   - **Build Command:** `npm run build`
   - **Output Directory:** `.next`
   - **Install Command:** `npm install`
4. **Environment Variables:** None are required for the current frontend-only release (see `.env.example`).
5. Deploy and verify HTTP 200 and security headers across `/`, `/farmer`, `/farmer/map`, `/farmer/planner`, `/dashboard`, and `/science`.

## 4. Self-Hosting with Node.js

```bash
npm ci
npm run build
PORT=3000 npm run start
```

Place behind a reverse proxy (Nginx / Caddy / Cloudflare) with HTTPS enabled. Geolocation (`navigator.geolocation` on `/farmer`) requires a secure context (`https://` or `http://localhost`).
