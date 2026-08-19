# Production UI/UX Polish Implementation Plan

> **For agentic workers:** Execute inline in P0 → P4 order. Do not start visual work if the golden path is broken.

**Goal:** Close the Parent/Child polish gap and make Bustan demo-ready without adding product surface.

**Architecture:** One CTA owner on the marketing hero. Activity `title` stays parent-facing; `childTitle` is the child-facing fact localized independently. Garden stages replace child-facing “Level N”. QA tools never render on child routes.

**Tech Stack:** Next.js 16, next-intl, Framer Motion, Playwright, Vitest.

## Global Constraints

- No large redesign. No new features.
- Preserve Parent Home (family-day timeline) and Library.
- Child Home stays one mission + quiet secondary.
- Ordinary TTS must never recite Qur’an.
- Do not commit on `main` unless asked.
- Islamic glossary: keep Allah, Qur’an, Salah, Dua, Assalamu alaikum. Marketing Arabic should not leave Latin “Deen” in headlines.

## Ownership

| Fact | Owner | Consumers |
|---|---|---|
| Hero primary CTA | `heroCta(hasChild)` | `/[locale]/page.tsx` |
| Parent activity title | `Activity.title` + locale overlay | Parent Home, Library, marketing cards |
| Child activity title | `Activity.childTitle` + overlay | Child Home, mission invite |
| Garden progression words | `gardenStage(level)` | Parent garden only |
| QA visibility | `DevTools` + `isDevQaEnabled` | Root layout; never `/child` |

## Task order

1. P0 reliability — golden path E2E, hide child QA, garden stage words
2. P1 first impression — one hero CTA, tablet hero, Arabic marketing, localized sample titles
3. P2 parent polish — settings switches, no duplicate language, tablet nav
4. P3 child polish — childTitle, picture-first invite, character identity, world depth
5. Validate lint / typecheck / unit / i18n / E2E / build
