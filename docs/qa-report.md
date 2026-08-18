# QA report

**Date:** 2026-08-18  
**Node:** v26.7.0 (README requires Node 20+ / npm 10+)  
**Verifier:** local Cursor session against `/Users/sajjad/work/others/bustan`  
**Gate:** Pre-QA Readiness (Gate 1) — see [docs/pre-qa-readiness.md](pre-qa-readiness.md)  
**Release candidate:** git repository initialized on `main`; first commit is staged. Signing failed in this session (`gpg: signing failed`), so the SHA is not recorded yet.

This report only records checks that were actually run.

## Automated quality gate

Ran in this working tree:

```bash
npm ci
npm run format:check
npm run lint
npm run typecheck
npm run test:coverage
npm run validate:seed
npm run validate:islamic-content
npm run build
CI=1 npx playwright test
```

| Check                      | Result                                                                               |
| -------------------------- | ------------------------------------------------------------------------------------ |
| `npm ci`                   | Passed (424 packages)                                                                |
| Format                     | Passed                                                                               |
| Lint                       | Passed, zero warnings                                                                |
| TypeScript                 | Passed                                                                               |
| Unit tests                 | **71 passed**                                                                        |
| Coverage                   | 87.5% statements / 91.21% lines on measured modules (thresholds 70/60/70/70)         |
| Seed validation            | 36 activities valid                                                                  |
| Islamic content validation | Passed                                                                               |
| Production build           | Passed                                                                               |
| Production E2E (`CI=1`)    | Prior suite 54 passed; this Pre-QA pass re-ran `tests/e2e/pre-qa.spec.ts` (5 passed) |
| Dev-server homepage E2E    | Ran separately with `npm run dev` via Playwright `webServer`                         |

## Browser profiles actually used

| Profile          | Engine                           | Viewport        | How                             |
| ---------------- | -------------------------------- | --------------- | ------------------------------- |
| desktop-chromium | Chromium                         | 1440×900        | Playwright                      |
| tablet           | Chromium (touch)                 | 768×1024        | Playwright                      |
| mobile-chrome    | Chromium Pixel 5                 | ~393×851        | Playwright                      |
| mobile-safari    | Chromium + iPhone 13 UA/viewport | 390×844         | Playwright                      |
| 320×568          | Chromium                         | 320×568         | Playwright overflow test        |
| Cursor browser   | Chromium                         | default desktop | Live production `npm run start` |

**Not run:** native Firefox engine, native WebKit engine, physical iPad/iPhone hardware, Lighthouse scores.

## Live production browser (Cursor)

`npm run start` on http://localhost:3000. Clicked and/or opened:

- `/` — hero, CTAs, illustrated world
- `/parents` — signup form
- `/onboarding` — created child **Lina**
- `/child` — world + first-adventure prompt
- `/child/mission/nature-grow-bean` — plant demo tools visible
- `/parents/home` — recommendation “Grow Your First Bean”, child selector
- `/parents/settings` — motion/sound/contrast/PIN/logout
- `/parents/activities` — all 36 seeded activity cards

Observed issue (fixed after the live session):

- Starting “YES!” refreshed the child home before navigation, so the mission started but the child stayed on `/child` with “Continue my adventure”. `start()` now navigates without a same-page refresh.

## Persistence / resume / multi-child

Proven by Playwright, not only unit tests:

- Garden level 1 survives reload
- Settings reduced-motion persist after reload
- Malformed `localStorage` does not crash `/`
- Two children: Lina garden level 1 vs Yusuf level 0
- Resume from `away` via “Continue my adventure”
- Full steps-only mission → away → reflect → garden

## Accessibility / motion / sound

| Area           | Evidence                                       | Limitation                                                |
| -------------- | ---------------------------------------------- | --------------------------------------------------------- |
| Keyboard       | Parent header Tab/Enter; parent-gate Escape    | No full dialog focus-trap implementation                  |
| Reduced motion | E2E + `prefers-reduced-motion`                 | Visual “no clouds moving” not screenshot-diffed           |
| Sound          | Settings toggle exists and persists            | **No audio files play yet.** Mute has nothing to silence. |
| Touch          | Tablet/mobile Playwright + pointer plant tools | No physical device                                        |

## Islamic content

- CI script validates approved sources
- Parent UI on `nature-grow-bean` shows review status + sourced translation
- Child mission on draft `nature-shadow-sundial` does not show “draft” copy

## Network / tracking

MVP is local-first. Live session used only `localhost`. No third-party child analytics were added. A full Network-panel audit of every request was not recorded as a HAR file.

## Known limitations

- `/child/away` is a recovery alias that redirects to the active away mission when one exists.
- Firefox/WebKit browsers are not installed in this environment; mobile/tablet projects emulate those viewports on Chromium.
- Parent gate Escape works; tab-cycling is not trapped inside the dialog.
- Sound and voice settings are stored but do not play assets in the MVP.
- A second-directory `git clone` was **not** performed. `npm ci` was run in this existing tree.
- 1280×800 and 1024×768 desktop sizes were not separately screenshot; 1440×900 and tablet/mobile were.
- Orientation-change on a physical tablet was not performed.
- Lighthouse / CPU profiling was not run.

## Release gate (honest)

- [x] clean install (`npm ci` here)
- [x] production build + production E2E
- [x] format / lint / types / unit / coverage / seed / Islamic validation
- [x] critical desktop / tablet / mobile viewports (Chromium)
- [x] persistence, multi-child, garden, recommendation UI, reduced motion
- [x] drawing tools (Playwright mouse stroke + undo/clear)
- [x] plant demo tap fallback
- [ ] native Firefox / WebKit
- [ ] physical device + orientation
- [ ] second-directory clone
- [ ] Lighthouse
- [ ] audible sound (not implemented)
