# SwimSight App Store Review Website

This repository contains the static website used for SwimSight's App Store review metadata.

SwimSight is a swimming app for pool swimmers, built around two themes: **swim performance** (net pace, SWOLF, distance, per-stroke splits, personal bests, progress trends) and **recovery** (readiness, HRV, sleep, load). All data is processed on device.

## Structure

- `site/`: static files deployed by Cloudflare Pages / Workers
- `site/index.html`: Simplified Chinese marketing URL — landing page with FAQ (`#support`)
- `site/support.html`: Simplified Chinese support URL
- `site/privacy.html`: Simplified Chinese privacy policy URL
- `site/zh-hant/index.html`: Traditional Chinese (`zh-Hant`) marketing URL
- `site/zh-hant/support.html`: Traditional Chinese (`zh-Hant`) support URL
- `site/zh-hant/privacy.html`: Traditional Chinese (`zh-Hant`) privacy policy URL
- `site/zh-hant/404.html`: Traditional Chinese 404 page for `/zh-hant/*`
- `site/styles.css` & `site/script.js`: styles and language toggle (`en` / `zh` / `zh-hant`) for root `404.html`

## Deploy With Cloudflare Pages

Use Git integration with GitHub.

- Production branch: `main`
- Build command: `exit 0`
- Build output directory: `site`

## Before Submitting To App Review

These are placeholders to replace before submitting to Apple:

- **App name**: `SwimSight` (used consistently across all pages)
- **Support email**: `swimsight.app@outlook.com`
- **Privacy "Last updated" date**: top of `site/privacy.html`
- **Screenshots**: real app screenshots are wired in (`site/swim-detail.png`, `site/swim-activity.png`, `site/swim-today.png`). Swap them for newer captures (PNG, ~1206×2622) any time

The privacy policy is a template — verify every statement against the app's actual behavior before submitting.

App Store Connect mapping:

- **Simplified Chinese (`zh-Hans`)**:
  - Marketing URL: `/`
  - Support URL: `/support.html` (or the homepage `#support` anchor)
  - Privacy Policy URL: `/privacy.html`
- **Traditional Chinese (`zh-Hant`)**:
  - Marketing URL: `/zh-hant/`
  - Support URL: `/zh-hant/support.html` (or `/zh-hant/#support`)
  - Privacy Policy URL: `/zh-hant/privacy.html`
