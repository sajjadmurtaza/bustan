# Bustan

A Muslim childhood growth companion: a short illustrated session that sends children into a real-world mission, then grows a garden from what they actually did.

## Why it exists

Most children’s products keep them watching. Bustan does the opposite.

**See → Think → Do → Explore → Reflect → Grow**

About five minutes on screen, then a practical activity with family, then an optional reflection. The garden never dies because a child was away.

## Product principles

- Real-world learning over screen time
- Progressive, age-safe challenges
- Islamic values when they fit naturally, never invented rulings
- Parent-child connection
- Non-addictive design: no streaks, loot, rankings, or FOMO
- Privacy: nickname-only, local-first, no child ads

## Technology

Next.js App Router, React, TypeScript, Tailwind CSS, Framer Motion, Zod, Vitest, Playwright. Persistence is local-first.

## Architecture

```text
UI
 ↓
Features
 ↓
Domain / use cases
 ↓
Repository interfaces
 ↓
LocalStorage adapter (versioned + validated)
```

A later Supabase adapter can replace storage without rewriting recommendation, garden, or mission rules. See [docs/architecture.md](docs/architecture.md).

## Getting started

Requires Node 20+ and npm 10+ (the lockfile is committed).

From a clean checkout:

```bash
npm ci
npm run verify
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

No environment variables are required. See `.env.example`.

In development only, a **QA tools** control can load deterministic family fixtures (profiles A–H), reset local state, or simulate old/corrupt storage. It is not shown in production.

## Quality commands

```bash
npm run lint
npm run typecheck
npm run test:coverage
npm run validate:seed
npm run validate:islamic-content
npm run test:e2e
npm run test:e2e:prod
npm run verify
npm run verify:full
```

Runtime QA notes live in [docs/qa-checklist.md](docs/qa-checklist.md), the Pre-QA gate in [docs/pre-qa-readiness.md](docs/pre-qa-readiness.md), and the dated [docs/qa-report.md](docs/qa-report.md).

`/child/away` recovers to the active child's away mission, or explains that none is waiting. The mission-specific screen remains `/child/mission/[id]/away`.

## Testing philosophy

Domain rules are pure functions with behavioral tests. Storage is validated and migrated. Playwright covers the homepage smoke path. Accessibility is part of Child and Parent UI (labels, buttons, reduced motion, contrast).

## Project structure

- `src/app` — Next.js routes
- `src/domains` — business rules, seeds, use cases
- `src/shared` — errors, clock, tokens, storage helpers, test factories
- `src/config` — routes, feature flags, env
- `docs/decisions` — architecture decision records

## Accessibility

Parents can reduce motion, raise contrast, and enlarge text. Child Mode uses large targets and real buttons. Reduced motion keeps a complete static world.

## Privacy

Child data stays in this browser. There are no public profiles, no chat, and no advertising identifiers.

## Islamic content safety

Child Mode shows Islamic copy only when `contentReviewStatus === "approved"` and sources are present. CI runs `npm run validate:islamic-content`.

## Architecture decisions

See [docs/decisions](docs/decisions).

## Roadmap

**Implemented:** local parent/child modes, living world, 36 activities, mission state machine, garden, reflection, parent dashboard, Give us something to do, validation, CI.

**Planned:** Supabase auth, printable cards, Ramadan world, longer projects, audible sound, native WebKit/Firefox CI.

**Future:** ages 4–12 tracks, offline kits, teacher accounts.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

MIT. See [LICENSE](LICENSE).
# bustan
