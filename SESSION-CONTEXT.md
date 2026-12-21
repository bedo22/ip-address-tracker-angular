# Session context — Angular rebuild

Give this file to the new session as its starting context. It carries the decisions,
constants, and values the new session cannot derive from code alone. The React repo is
the implementation reference.

```text
Project: rebuild the IP Address Tracker (Frontend Mentor) in Angular, in a new repo/folder.
Folder: E:\Freelancer\Frontend Mentor\ip-address-tracker-angular
Repo: https://github.com/bedo22/ip-address-tracker-angular
Reference (React, done): E:\Freelancer\Frontend Mentor\ip-address-tracker-master — copy behavior, design tokens, and tests structure from it.
Design: Docs/style-guide.md and Docs/image-to-ui-workflow.md in the React repo; Figma file "Ip address opencode version" (frames 7:2 desktop, 11:70 mobile).
API: IPify country,city — lookup() with optional target, abortable initial load; canonical hostname via WHATWG URL parser (1.2.3 -> 1.2.0.3); ApiKey in .env (public-by-design, ADR-0001).
Map: Leaflet + OpenStreetMap, world view then flyTo zoom 13 on coordinate change, custom pin src/assets/icon-location.svg, no popup/zoom controls, OSM attribution only.
UI library: Spartan/ui as the shadcn/ui equivalent — brain (@spartan-ng/brain + @angular/cdk) via npm, helm styles copied into the repo; add only Button/Input/Card/Separator at A3 (Discovery decision, first Angular project = reduce complexity). ZardUI rejected: full copy-core churn, no auto-update. @shadcn/lint is React/Vue/Svelte only — Angular ESLint is the general lint replacement; a custom design-token template rule is deferred to A5.
Structure: components under src/app/, each in its own folder with separate .ts/.html/.css (CLI-generated); root app component replaces App.tsx, src/main.ts + src/index.html (base href /ip-address-tracker/) + src/styles.css (tokens) inside src/; static assets in public/assets/ with same names; src/lib/ pure TS carried unchanged (ipify, search-input, format-info, user-error); one flat ip-lookup.service.ts in src/app/ with Signals replaces useIpLookup (App triggers initial load via ngOnInit; cn helper dropped); environments: local gitignored environment.ts copied from environment.example.ts + prod file generated in CI from the GitHub secret via fileReplacements (no .env dependency); tests: unit *.spec.ts colocated in src/app/ (Vitest), Playwright e2e stays in root tests/ with same names/scenarios (webServer command switches to Angular); root configs from ng new (angular.json replaces vite.config.ts; relative imports, no @ alias except Spartan-forced paths; lefthook/prettier/playwright.config.ts/components.json carried over with Angular commands).
Behavior: Visitor IP auto-load; form locked while loading; last result kept on failure; one contextual alert (429/network specific, rest generic); validation via WHATWG URL + label checks (incl. underscore rejection); long card (>360px below lg) becomes a section above the map.
UX tokens: gray-950 #2B2B2B, gray-400 #767676 (darkened for WCAG), separator #D8D8D8, button-hover #3F3F3F, brand gradient #453E99->#5F87F2; Rubik 400/500/700.
Stages: Discovery done (stack, structure, Spartan/UI recorded above) -> A1 setup -> A2 structure (architecture + state-management discussion first, before writing the service) -> A3 static styling -> A4 Leaflet+API -> A5 hardening (39 mocked Playwright tests, Lighthouse 100). Break into problems and discuss one by one.
Git: trunk-based on main, short-lived feat/* branches, PR + squash merge, no direct push to main.
```
