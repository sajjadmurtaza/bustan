# Contributing

## Setup

```bash
npm ci
npm run verify
npm run dev
```

Node 20+ and npm 10+ are required. Use `npm ci` so the lockfile is the source of truth.

## Branching

Use a short branch name: `feat/garden-levels`, `fix/mission-resume`.

## Expectations

- Domain rules stay out of React click handlers.
- Add or update tests for behavior you change.
- Child Mode must stay touch-friendly and reduced-motion safe.
- Do not invent Qur’an or hadith text.
- Do not add streaks, loot, or child rankings.

## Pull request checklist

- [ ] Tests added/updated
- [ ] Accessibility considered
- [ ] Reduced motion considered
- [ ] No new lint errors
- [ ] No unsafe child data usage
- [ ] Islamic content properly sourced/reviewed
- [ ] README/docs updated if behavior changed
