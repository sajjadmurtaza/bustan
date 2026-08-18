# Testing strategy

Most tests are fast unit tests around recommendation, mission transitions, garden growth, migrations, and Islamic visibility.

```text
Unit tests        ████████████████████
Integration       ███████████
Component         ████████
E2E               ████
```

Use factories in `src/shared/testing/factories.ts` and deterministic QA profiles in `src/shared/testing/qa-profiles.ts` (A–H plus a long-content stress profile). Prefer real domain functions. Mock only storage, clock, and future network.

Development-only reset/load helpers live in `src/lib/dev/qa-tools.ts` and must never appear in production UI.

`npm run test:coverage` measures domain and storage modules.

Excluded from coverage, with reason:

- `src/domains/activities/seed.ts` — validated by `npm run validate:seed`
- `src/shared/design/tokens.ts` — constants only
- `src/shared/types/ids.ts` — branded type helpers
- `src/shared/lib/logger.ts` — development logging edge, never child data

Core recommendation, mission, garden, Islamic visibility, and migration files remain in the threshold.
