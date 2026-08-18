# Production & Child-Delight Sprint

> Execute in this session. Do not destabilize Count the Spoons.

**Goal:** Close the quality gap so all six demos and parent surfaces match the working golden path.

**Architecture:** Completions are the only progress fact. Parent PIN lock is a session UI boundary, not auth. Demo primitives share SEE → HEAR → TOUCH → REACTION → SUCCESS → CELEBRATE → TRY FOR REAL.

**Tech Stack:** Next.js 16, next-intl, Vitest, Playwright, Framer Motion, existing celebration/play modules.

## Seams

- Garden words come from completion **counts**. Visual garden **levels** stay `floor(count / 3)`.
- `parentSession` in sessionStorage: child mode writes locked; protected parent routes require unlock; intended path stays.
- Locale switch assigns `/{locale}{pathname}` and writes `preferredLocale`. Mission data lives in localStorage and must survive.

## Out

New categories, characters, missions, XP, streaks, parent-home redesign, tour, full help docs.
