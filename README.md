# Bustan

A local-first companion for Muslim families. Children ages 3–8 spend a few minutes in an illustrated world, then leave the screen to do something real. Completing a mission can grow their garden. Missed days never reset it.

**See → Touch → React → Discover → Succeed → Celebrate → Do it for real**

Use Bustan when you want a short on-screen warm-up that sends a child into a real activity — not another thing to watch.

## How a day works

The child should not type URLs or learn menus. After a parent creates a family in this browser, the loop is automatic:

```mermaid
flowchart LR
  W["Child world"] --> Y["YES!"]
  Y --> P["Picture play"]
  P --> R["Now YOU try!"]
  R --> D["Go do it"]
  D --> B["I'm Back!"]
  B --> F["Faces + draw"]
  F --> G["Look! It grew!"]
  G --> W
```

| When                                 | What you see                                        | What to do                                                   |
| ------------------------------------ | --------------------------------------------------- | ------------------------------------------------------------ |
| First visit to the child world       | “Hi {name}!” and **Grow a bean!**                   | Tap **YES!**                                                 |
| Coming back mid-mission              | The same mission card (bean says **Keep Growing!**) | Tap **YES!** — it resumes the step they left                 |
| During picture play                  | A picture, a short line, a speaker                  | Touch what you see. Tap the speaker to hear it again         |
| Play just finished                   | **You did it!** then **Now YOU try!**               | Tap **Now YOU try!**                                         |
| Ready to leave the screen            | 3 materials and 3 steps                             | Tap **Go do it!** (bean: **Go grow your bean!**)             |
| Doing the real thing                 | A quiet waiting screen                              | Put the device down and do it                                |
| After a short wait                   | **I'm Back!**                                       | Tap when you return                                          |
| After “I'm Back!”                    | **How was it?** plus **Draw it!**                   | Pick a face, draw, tap **Look! It grew!**                    |
| Left mid-drawing                     | Resume card                                         | **YES!** opens the same drawing screen                       |
| Want another place (ages 6–8)        | **Explore**                                         | Tap a place on the map, then a mission                       |
| Child is restless (ages 6–8)         | **I'm Bored!**                                      | Pick a vibe; Bustan offers one mission                       |
| See the garden                       | **My Garden**                                       | Tap it anytime from the child world                          |
| Parent needs settings or the library | **Parents** in the child header                     | Enter the 4-digit PIN, or answer the math question if no PIN |

The house icon always returns to the child world.

### First-visit play vs later missions

| Mission          | Child title           | How they usually get there                        |
| ---------------- | --------------------- | ------------------------------------------------- |
| Grow a Bean      | **Grow a bean!**      | First **YES!**                                    |
| Find the Biggest | **Find the Biggest!** | Think place on the map, or a later recommendation |
| Build a Bridge   | **Build a bridge!**   | Build place on the map, or a later recommendation |

Other catalog missions use the same loop. Memory, movement, and cloud-watch now use the same picture-first play grammar as spoons, bean, and bridge.

## Set up a family (parents first)

Requires Node 20+ and npm 10+. Run from the repo root. No environment variables are required. See `.env.example`.

```bash
npm ci
npm run verify
npm run dev
```

For a clean local demo (no Next.js compile overlay, no `/dev` playground, no QA child controls):

```bash
npm ci
npm run build
npm run start
```

Then open [http://localhost:3000](http://localhost:3000). You land on `/en`.

`npm run start` is the production server. Use that for final QA, not `npm run dev`.

Child Mode opens only after a parent account and a child profile exist **in this browser**.

```mermaid
flowchart TD
  A["Homepage /en"] --> B{"Child already on this device?"}
  B -->|No| C["Start Your Family"]
  B -->|Yes| D["Start {name}'s Adventure"]
  C --> E["For parents"]
  E --> F{"Account on this device?"}
  F -->|No| G["Create account<br/>email + password 6+"]
  F -->|Yes| H["Log in"]
  G --> I["Create a child profile"]
  H --> J{"Child profile exists?"}
  J -->|No| I
  J -->|Yes| K["Parent home"]
  I --> L["Create adventure world"]
  L --> M["Child world"]
  K --> N["Start {name}'s adventure"]
  N --> M
  D --> M
```

**First time on this browser**

1. Homepage → green **Start Your Family** (or header **For Parents**).
2. Keep **Create account**, enter email and a password of 6+ characters, **Continue**.
3. **Create a child profile**: nickname (required), age 3–8, interests, time, place. Optional 4-digit PIN.
4. **Create adventure world** → illustrated child world → **YES!**.

**Already signed up on this browser**

1. Homepage → **For Parents** → **Log in** (this device holds one parent account).
2. **Continue** → parent home if a child exists.
3. **Start {name}'s adventure**, or homepage **Start {name}'s Adventure**.

A private window has no family yet — use the first-time path.

### Parent screens after setup

| You want                         | Where                                      |
| -------------------------------- | ------------------------------------------ |
| Start the child’s world          | Parent home → **Start {name}'s adventure** |
| Language, voice, motion, PIN     | Parent **Settings**                        |
| Browse all 36 activities         | Parent **Library**                         |
| A one-off “right now” suggestion | Parent **Right now**                       |

Spoken prompts follow the family language in Settings. Play still works if speech is off.

## Child Mode

Age changes the UX, not just the wording:

| Band             | Ages | What changes                                                                |
| ---------------- | ---- | --------------------------------------------------------------------------- |
| Little Explorer  | 3–5  | Larger type and targets, one primary action, visual-first play              |
| Growing Explorer | 6–8  | More choices, slot words, **Explore** and **I'm Bored!**, slower idle hints |

Give a child the device without explaining the UI. Observation notes: [docs/child-play-test.md](docs/child-play-test.md).

## Locales

Routes are locale-prefixed. Opening `/` sends you to a locale path such as `/en`. English is the default when the browser language is not one of the eleven below.

Supported: English, Arabic, Urdu, Japanese, German, French, Hindi, Bengali, Turkish, Spanish, Indonesian. Arabic and Urdu are RTL.

Change language in Parent Settings. Rules and glossary: [docs/localization.md](docs/localization.md).

## Search (SEO)

The marketing home, parent landing, and activity library are indexable. Child Mode, onboarding, parent dashboards, and `/dev` are `noindex`.

Set `NEXT_PUBLIC_SITE_URL` to the live origin before deploying so sitemap, canonical, Open Graph, and hreflang use the real host. Optional `NEXT_PUBLIC_GSC_VERIFICATION` is the Search Console HTML-tag token.

- Sitemap: `/sitemap.xml`
- Robots: `/robots.txt`
- Notes: [docs/seo.md](docs/seo.md)

## Quality commands

```bash
npm run lint
npm run typecheck
npm run test:coverage
npm run validate:seed
npm run validate:islamic-content
npm run validate:i18n
npm run test:e2e
npm run test:e2e:prod
npm run verify
npm run verify:full
```

For child demos that match production (no QA panel), use `npm run build && npm run start`.

In `npm run dev` only, **QA tools** sits bottom-right on parent and marketing pages (hidden on every `/child` route). It can load family fixtures A–H (profile B is Lina, age 5), reset local state, or simulate old storage.

QA notes: [docs/qa-checklist.md](docs/qa-checklist.md), [docs/pre-qa-readiness.md](docs/pre-qa-readiness.md), [docs/qa-report.md](docs/qa-report.md).

`/en/child/away` recovers to the active child's away mission, or explains that none is waiting. The mission screen is `/en/child/mission/[id]/away`.

## Architecture

```text
UI (src/app/[locale])
 ↓
Screens / play components
 ↓
Domain (mission, garden, recommend, child-play)
 ↓
Repositories
 ↓
localStorage (Zod-validated, schema v4, key bustan.local.v1)
```

A later Supabase adapter can replace storage without rewriting recommendation, garden, or mission rules. See [docs/architecture.md](docs/architecture.md).

## Project structure

- `src/app/[locale]` — App Router pages
- `src/i18n` — locales, routing, fonts
- `src/domains` — business rules, including `child-play` (age band + play machines)
- `src/components/child/play` — reusable child interactions
- `src/shared` — tokens, storage schema, test factories
- `src/config` — routes, flags, env
- `docs/decisions` — ADRs

## Testing

Domain rules are pure functions with Vitest. Storage is migrated and validated. Playwright covers mission flow, persistence, reduced motion, and locale paths (`/en/...`).

## Accessibility and audio

Parents can reduce motion, raise contrast, enlarge text, and mute spoken prompts or sound effects. Child Mode uses large targets and real buttons. Reduced motion still completes the loop. Audio is never required to understand a task.

## Privacy

Child data stays in this browser (`localStorage`). Nickname only. No public profiles, child chat, or ads.

## Islamic content

Child Mode shows Islamic copy only when `contentReviewStatus === "approved"` and sources are present. CI runs `npm run validate:islamic-content`.

## Roadmap

**In the repo now:** parent/child modes, living world, 36 activities, mission machine, garden, reflection, i18n + RTL, Little/Growing Explorer, picture-first play for bean / sizes / bridge, QA fixtures, CI.

**Next:** raise the other digital demos to the same quality, human-review non-English activity copy, optional recorded narration, Supabase auth.

**Later:** printable cards, Ramadan world, teacher accounts.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

MIT. See [LICENSE](LICENSE).
