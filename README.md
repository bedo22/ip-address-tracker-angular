# IP Address Tracker (Angular)

A Frontend Mentor challenge built with Angular, TypeScript, Tailwind CSS, Spartan/ui, and Leaflet. This is the Angular rebuild of the React implementation in [ip-address-tracker-master](https://github.com/bedo22/ip-address-tracker); behaviour, design tokens, and test structure are carried over from it.

**Live demo:** https://bedo22.github.io/ip-address-tracker-angular/

![IP Address Tracker — desktop](preview.png)

## Overview

The app resolves any IP address (IPv4/IPv6) or domain to its location via the IPify Geolocation API (Country + City) and shows the result on an interactive Leaflet/OpenStreetMap map with a custom pin. On load it automatically shows your own public IP location.

Built to the Frontend Mentor designs at 375px (mobile) and 1440px (desktop), with accessible form validation and committed Playwright verification (behaviour, visual Figma baselines, and axe accessibility).

## Features

- Automatic visitor IP lookup on page load (abortable, aborted on destroy)
- Search by IPv4, IPv6, or domain (shorthand forms like `1.2.3` are canonicalized by the WHATWG `URL` parser and sent as `1.2.0.3`)
- Leaflet map: world view initially, smooth `flyTo` (zoom 13) to each successful result, custom location pin, no popup; scroll-wheel, touch, double-click, and keyboard zoom work
- Accessible validation: specific message per failure kind (empty, spaces, malformed IPv4/IPv6/domain), live clearing, `aria-invalid`/`aria-describedby` synced with a single `role="alert"` slot, IME-safe Enter (native form submission), `enterKeyHint="search"`
- Contextual error handling: rate-limit (`429`) and network failures get a specific clause, everything else falls back to a generic message naming the submitted target; the last successful result always stays on the card and map
- Loading state: the whole form locks while a lookup is in flight (no skeleton/spinner)
- Long values wrap inside the card (`overflow-wrap: anywhere`); below `lg` a card taller than 360px drops into normal flow as a section above the map so it never covers the pin; normal results and desktop always keep the floating overlap design
- Responsive from 320px to large screens

## Tech stack

- Angular 22 + TypeScript + Tailwind CSS v4 (`--style=tailwind` at generation; design tokens in `src/styles.css`)
- Spartan/ui helm components (Button, Input, Card) copied into `src/app/ui/` via the official generators and customized on the design; behaviour primitives via `@spartan-ng/brain` + Angular CDK
- Leaflet + OpenStreetMap tiles (`src/app/ip-map/`)
- IPify Geolocation API v2 (`country,city`); the public-by-design client key lives in the gitignored `src/environments/environment.ts` locally and the `IPIFY_API_KEY` repository secret in CI (production build uses `fileReplacements`; see `environment.example.ts`)
- Vitest unit tests (Angular CLI default), Playwright (Chromium) behaviour + visual + axe tests, Lighthouse for accessibility; ESLint (angular-eslint) for linting; Prettier formatting gated by lefthook on commit and mirrored in CI

## Project structure

```text
src/
  app/
    app.ts/html           root composition; triggers the initial load (ngOnInit)
    search-form/          draft + validation signals, single alert slot
    info-card/            the four lookup values (reads the service result)
    ip-map/               Leaflet lifecycle + custom pin + flyTo sync
    ui/                   Spartan/ui helm sources we own (button, input, card, utils)
    ip-lookup.ts          lookup state owner (Signals: result, isLoading, lookupError)
  lib/
    ipify.ts              the single network boundary (fetch lookup + IpifyRequestError)
    search-input.ts       WHATWG URL parsing -> canonical target | message
    format-info.ts        response -> four card values
    user-error.ts         failure classification -> contextual message
  environments/           environment.ts (local, gitignored) + example template
  config.ts               IPify base URL + key from environments
  styles.css              design tokens, header pattern, info separators
tests/
  stage4.spec.ts          lookup / map / geometry behaviour (all API-mocked)
  search-form.spec.ts     validation behaviour
  accessibility.spec.ts   axe accessibility sweep (desktop + mobile)
  visual/homepage.spec.ts header/card/button baselines vs Figma exports
```

## Running locally

Prerequisites: Node 22 and pnpm (`corepack pnpm` works if pnpm is not installed globally).

```bash
pnpm install
cp src/environments/environment.example.ts src/environments/environment.ts
# set your IPify API key (free key, no card) in src/environments/environment.ts
pnpm start            # http://localhost:4200/
```

Production build and preview (the served app uses the `/ip-address-tracker-angular/` base path, as on GitHub Pages):

```bash
pnpm exec ng build --base-href=/ip-address-tracker-angular/
```

## Verification

All committed tests mock the IPify API and map tiles locally — they spend zero API credits.

```bash
pnpm test --no-watch        # unit tests (Vitest)
pnpm exec playwright install chromium   # once
pnpm test:e2e               # behaviour + visual + axe (48 tests, 3 skipped)
RUN_LIVE_TILES=1 pnpm exec playwright test tests/map-tiles-live.spec.ts
```

- `tests/stage4.spec.ts` — initial load success/failure and recovery, slow-search lock, canonical target (`1.2.3` → `1.2.0.3`), 429/network retention, single-slot transitions, long-value overflow, pin geometry at five mobile sizes, desktop floating-card regression.
- `tests/visual/homepage.spec.ts` — header (desktop 0.0125 / mobile 0.05), card (desktop 0.035 / mobile 0.05), and search-button interior baselines cropped from the certified Figma exports, plus an icon-centering geometry assertion.
- `tests/accessibility.spec.ts` — axe sweep with zero violations on desktop and mobile.
- Lighthouse against the local production build: accessibility **100**, SEO 100, best practices 96, performance 87 (local static server; simulated mobile).
- CI (`.github/workflows/ci.yml`) runs format, lint, build, unit tests, and the full Playwright suite on every pull request; deploy (`.github/workflows/deploy.yml`) publishes to GitHub Pages on merge to `main`. lefthook runs the same format+lint gates locally on commit.

## Docs

- `SESSION-CONTEXT.md` — the decisions, constants, and values that code alone cannot derive (stack choices, structure, tokens, stage plan).
- The React reference repo carries the full design workflow record (`Docs/style-guide.md`, `Docs/image-to-ui-workflow.md`, and ADRs including the public API-key decision); this rebuild follows the same behaviour and tokens.

## Acknowledgments

- Frontend Mentor challenge: IP Address Tracker
- IPify Geolocation API and OpenStreetMap contributors
- Leaflet.js, Spartan/ui
