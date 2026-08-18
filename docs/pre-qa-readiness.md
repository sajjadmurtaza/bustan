# Pre-QA Readiness Gate

**Date:** 2026-08-18  
**Scope:** frozen for final QA (bug fixes, a11y, polish, tests, docs only)  
**Working tree:** `/Users/sajjad/work/others/bustan`

This document is Gate 1. Final QA (Gate 2) must not start until the checklist below is green or an item is explicitly marked non-blocking.

## Three-gate model

1. **Pre-QA readiness** — build health, schema, fixtures, privacy baseline (this file)
2. **Functional + visual QA** — flows, devices, interaction, accessibility polish
3. **Release / interview gate** — clean clone, production E2E, known limitations

## Checklist

| Item                                 | Status             | Evidence                                                     |
| ------------------------------------ | ------------------ | ------------------------------------------------------------ |
| Feature scope frozen                 | Pass               | No new product features in this pass                         |
| No required MVP TODOs in `src/`      | Pass               | Only HTML `placeholder=` attributes                          |
| No placeholder production content    | Pass               | Seed is 36 real activities; unused Next starter SVGs removed |
| Clean `npm ci`                       | Pass               | 424 packages, 0 vulnerabilities                              |
| Format / lint / typecheck            | Pass               | `format:check`, `lint --max-warnings=0`, `tsc --noEmit`      |
| Coverage thresholds                  | Pass               | 71 tests; 87.5% stmts / 91.21% lines                         |
| Seed validation                      | Pass               | `npm run validate:seed`                                      |
| Islamic content validation           | Pass               | `npm run validate:islamic-content`                           |
| Production build                     | Pass               | `next build` succeeded; `/child/away` now in route table     |
| Deterministic QA profiles A–H        | Pass               | `src/shared/testing/qa-profiles.ts`                          |
| Dev reset / fixture tooling          | Pass               | Development-only `QA tools` panel                            |
| Storage migration + corrupt recovery | Pass               | Unit + existing Playwright                                   |
| Long-content layouts                 | Pass               | Stress fixture + 320 overflow E2E                            |
| Smallest viewport 320×568            | Pass               | Homepage + stress + route smoke                              |
| Duplicate actions                    | Pass               | Idempotent mission start/status + reflection                 |
| Direct URLs / missing entities       | Pass               | Recovery screens; `/child/away` alias                        |
| Offline / network                    | Honest             | Local-first after assets load; no offline PWA claim          |
| Dependency review                    | Pass               | next, react, zod, framer-motion only in runtime              |
| Secret scan                          | Pass               | No `.env` committed; MVP needs no keys                       |
| Child-data logging review            | Pass               | Logger never receives nicknames, PINs, or reflections        |
| Character consistency                | Pass               | Shared SVG palettes in `character.tsx`                       |
| Islamic visual + content review      | Pass               | `docs/islamic-content-review.md`                             |
| Activity safety + parent reality     | Pass               | Household materials, short prep                              |
| Catalog balance                      | Pass with note     | 6 per category; indoor-heavy by design                       |
| Empty / loading states               | Pass               | Library empty search, garden zero, ChildLoading              |
| Reduced motion / sound-off           | Honest             | Reduced-motion E2E exists; no audio assets yet               |
| Console / network baseline           | Honest             | Route smoke asserts no pageerror; no HAR captured            |
| Performance baseline                 | Honest             | No Lighthouse; no obvious blocking assets                    |
| Browser / device matrix documented   | Pass               | `docs/browser-device-support.md`                             |
| README matches reality               | Pass               | `npm ci` + `npm run verify`                                  |
| Release-candidate commit             | Staged on `main`   | `git init` done; GPG signing blocked this session            |

## QA profiles

| ID  | Meaning                                           |
| --- | ------------------------------------------------- |
| A   | New family, no children                           |
| B   | Age 5, no history                                 |
| C   | Age 8, garden progress                            |
| D   | Two children, separate progress                   |
| E   | `digital_demo` on `nature-grow-bean`              |
| F   | `away`                                            |
| G   | `ready_to_reflect`                                |
| H   | Multi-week completions, reflections, parent notes |

Load them in `next dev` with the **QA tools** control. It is not rendered in production (`NODE_ENV === "production"`).

## Intentional external requests

After load, core UX is local. Intentional requests in development/production:

- Same-origin Next.js assets (`/_next/*`)
- Google Fonts for Nunito and Source Sans 3 (layout)

There is no advertising, child analytics, or remote image dependency for missions.

## Catalog note

36 activities, 6 per garden category. The catalog is indoor-leaning (most missions work in an apartment). Outdoor options exist in Nature and Move. This is accepted for the 5–8 MVP rather than adding new features during scope freeze.

## What final QA still owns

Physical devices, native Firefox/WebKit, orientation on hardware, virtual keyboard on a phone, zoom at 200%, Lighthouse, and a second-directory clone. Those are Gate 2 / Gate 3, not excuses to skip this gate.
