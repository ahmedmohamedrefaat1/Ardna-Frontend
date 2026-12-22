# Security & Reliability Review — Ardna Frontend

**Date:** December 22, 2026

---

## 1. Secrets & Sensitive Data Audit

- **Credentials / API Keys:** Scanned entire repository; **zero** hardcoded secrets, tokens, private keys, or `.env` files exist.
- **Configuration Hygiene:** Added `.env.example` clearly documenting that no secrets are required. Verified `.gitignore` excludes `.env*` while preserving `!.env.example`.
- **Client Storage Privacy:** Local demo profiles stored in `localStorage` (`ardna-app-state`) contain no passwords or authentication tokens; the UI explicitly instructs users not to enter sensitive personal data.

---

## 2. Dependency Vulnerability Remediation (`npm audit`)

| Metric | Before Audit | After Remediation |
| --- | --- | --- |
| Total Audited Packages | 405 | 350 (-55 packages) |
| Critical Vulnerabilities | **2** (`next@15.3.0`, `cross-spawn`) | **0** |
| High Vulnerabilities | **2** (`sharp`, `postcss`) | **1** (`postcss` via `next@15.5.31`) |
| Moderate Vulnerabilities | **7** (`minimatch`, `semver`, etc.) | **1** (`next@15.5.31` transitive) |
| **Total Vulnerabilities** | **11** | **2** |

### Remaining Transitive Advisory Assessment
- The 2 remaining advisories trace to `postcss <=8.5.22` bundled inside `next@15.5.31`. Resolving them requires a breaking major upgrade to `next@16.5.3`.
- **Risk Rating for Ardna:** **Low / Mitigated.** Ardna processes only static, developer-authored local CSS (`app/globals.css`) at build time and never compiles untrusted user-supplied CSS at runtime.

---

## 3. Application & HTTP Security Hardening

- **HTTP Security Headers (`next.config.ts`):** Configured and verified live on production `next start`:
  - `X-Content-Type-Options: nosniff` (prevents MIME-type sniffing)
  - `X-Frame-Options: DENY` (prevents clickjacking)
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `Permissions-Policy: camera=(), microphone=()` (geolocation remains allowed for `/farmer`)
- **Removed Unused Image Proxy Surface:** Deleted unused `images.remotePatterns` (`images.unsplash.com`, `upload.wikimedia.org`) from `next.config.ts`, eliminating unnecessary Next.js Image Optimization SSRF/DoS surface.
- **XSS / DOM Safety:** Verified zero occurrences of `dangerouslySetInnerHTML`, `eval`, or `innerHTML` across all React components. (Leaflet `divIcon` uses static constant HTML `'<span></span>'` with zero user input.)
