# Bustan

A local-first companion for Muslim families. Children ages 3–8 spend a few minutes in an illustrated world, then leave the screen to do something real. Completing a mission can grow their garden. Missed days never reset it. The garden shows growth in the world — souvenirs, drawings, places that look more alive — not a score, coins, or streaks.

**See → Touch → React → Discover → Succeed → Celebrate → Do it for real**

Use Bustan when you want a short on-screen warm-up that sends a child into a real activity — not another thing to watch.

Screenshots below are from English at `http://localhost:3000` (marketing/parent at desktop width, Child Mode at phone width). Recapture with `npx tsx scripts/capture-readme-screens.ts` while `npm run dev` is running. The stills live in `docs/readme/` for GitHub only — `.vercelignore` keeps that folder out of the Vercel upload. They are not in `public/`, so the live site never serves them.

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
  F --> S["I'm done!"]
  S --> G["Look! It grew!"]
  G --> W
```

| When                                 | What you see                                         | What to do                                                       |
| ------------------------------------ | ---------------------------------------------------- | ---------------------------------------------------------------- |
| First visit to the child world       | “Hi {name}!” and **Grow a bean!**                    | Tap **YES!**                                                     |
| Coming back mid-mission              | **Keep Going!**                                      | Tap **Keep Going!** — it resumes the step they left              |
| New offer after the bean is saved    | “Want to try this?” and a mission title              | Tap **YES!**                                                     |
| During picture play                  | A picture, a short line, a speaker                   | Touch what you see. Tap the speaker to hear it again             |
| Play just finished                   | A short cheer, then **Now YOU try!**                 | Tap **Now YOU try!**                                             |
| Ready to leave the screen            | 3 materials and 3 steps                              | Tap **Go do it!** (bean: **Go grow your bean!**)                 |
| Doing the real thing                 | A quiet waiting screen                               | Put the device down and do it                                    |
| After a short wait                   | **I'm Back!**                                        | Tap when you return                                              |
| After “I'm Back!”                    | **How was it?** plus **Draw it!**                    | Pick a face, draw, tap **I'm done!**                             |
| After “I'm done!”                    | **Look! It grew!**                                   | Tap **See your garden**                                          |
| Left mid-drawing                     | Resume card                                          | **Keep Going!** opens the same drawing screen                    |
| Want another place (ages 6–8)        | **Explore**                                          | Tap a place on the map, then a mission                           |
| Child is restless (ages 6–8)         | **I'm Bored!**                                       | Noor asks **What do you want?** — tap Build, Move, Help, Make, or Outside |
| See the garden                       | **My Garden**                                        | Tap it anytime from the child world                              |
| Parent needs settings or the library | **Parents** in the child header                      | Enter the 4-digit PIN, or answer the math question if no PIN     |

The house icon returns to the child world. On an open mission it asks **Go Home?** first.

Opening a different `/child/mission/…` URL while one mission is already in progress resumes the active mission. Start a new one from the child world, Explore, or I'm Bored!.

## Walkthrough

### 1. Open the site

Requires Node 20+ and npm 10+. From the repo root:

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). You land on `/en`.

For a clean demo (no Next.js overlay, no `/dev` playground, no QA panel):

```bash
npm ci
npm run build
npm run start
```

No environment variables are required. See `.env.example`. Child Mode opens only after a parent account and a child profile exist **in this browser**.

### 2. Marketing home — first visit

No family on this device. The green button is **Start Your Family**. Header links: **Activities** (public catalog) and **For Parents**.

![New-family homepage](docs/readme/01-home-new-family.jpg)

The same page explains the five steps (See → Try → Go outside → Come back → Watch Bustan grow), sample missions, the six places, and that there are no ads, public profiles, or streak pressure.

### 3. Marketing home — family already here

If a child profile exists in this browser, the hero becomes **Start {name}'s Adventure**.

![Returning-family homepage](docs/readme/02-home-returning-family.jpg)

### 4. Create a parent account

**For Parents** or **Start Your Family** opens `/en/parents`. This device holds one parent account. Email plus a password of 6+ characters. Switch the tab to **Log in** if the account already exists.

![Create account](docs/readme/03-parents-create-account.jpg)

A private window has no family — use this path again.

### 5. Public pages (no login)

These are indexable. They describe missions; they do not open Child Mode.

| Page                         | What it is                                      |
| ---------------------------- | ----------------------------------------------- |
| `/en/about`                  | What Bustan is and is not                       |
| `/en/activities`             | Public catalog                                  |
| `/en/activities/think`       | One place (Think, Build, Grow, Create, Move, Character) |
| `/en/activities/age-3-5`     | Ages 3–5 (also `/age-6-8`)                      |
| `/en/activities/grow-a-bean` | One featured mission                            |
| `/en/guides/…`               | Parent guides                                   |
| `/en/ramadan`                | Ramadan landing                                 |
| `/en/ramadan/activities`     | Ramadan activity list                           |

![About](docs/readme/04-about.jpg)

![Public activities](docs/readme/05-public-activities.jpg)

![Think category](docs/readme/06-public-category-think.jpg)

![Ages 3–5](docs/readme/07-public-ages-3-5.jpg)

![Grow a bean (public)](docs/readme/08-public-grow-a-bean.jpg)

![Guide](docs/readme/09-public-guide.jpg)

![Ramadan](docs/readme/10-ramadan.jpg)

![Ramadan activities](docs/readme/11-ramadan-activities.jpg)

Opening `/` with an Arabic browser language, or `/ar`, is RTL:

![Arabic homepage](docs/readme/12-home-arabic-rtl.jpg)

Supported locales: English, Arabic, Urdu, Japanese, German, French, Hindi, Bengali, Turkish, Spanish, Indonesian. Change language later in Parent Settings.

### 6. Create a child profile

After signup with no child, you reach onboarding. Required: nickname, age 3–8, interests, typical time, place. Optional: 4-digit parent PIN, hijab, adult nearby. **Create adventure world** opens Child Mode.

![Onboarding](docs/readme/13-onboarding-child.jpg)

### 7. Parent home

`/en/parents/home` — **{name}'s week**. No scores or ranking. A recommended mission, why it was picked, materials/safety, and **Start {name}'s adventure**. Header **Start {name}'s Bustan** also opens Child Mode.

Nav: **Home**, **Right now**, **Library**, **Garden**, **Settings**, **Help**. Switch the active child from the name menu. **Add another child** / **Browse the library** sit below.

![Parent home](docs/readme/14-parent-home.jpg)

### 8. Right now

`/en/parents/now` — one safe suggestion for this moment (age, safety, time, place).

![Right now](docs/readme/15-parent-right-now.jpg)

### 9. Library

`/en/parents/activities` — all 36 missions. Open one for materials, steps, safety, and Islamic notes (child-facing copy only when `contentReviewStatus === "approved"`).

![Library](docs/readme/16-parent-library.jpg)

![Activity detail](docs/readme/17-parent-activity-detail.jpg)

### 10. Parent garden

`/en/parents/garden` — places that are growing vs not yet explored. Derived from completed real-world missions. Not a grade or a score.

![Parent garden](docs/readme/18-parent-garden.jpg)

### 11. Settings

`/en/parents/settings` — family language, PIN, reduce motion, contrast, text size, voice, tap sounds, world sounds, mute all, speech rate, screen-time reminder.

Spoken prompts follow this language. Play still works if speech is off.

![Settings](docs/readme/19-parent-settings.jpg)

### 12. Help

`/en/parents/help` — common questions (garden, voice, language, Parent Mode).

![Help](docs/readme/20-parent-help.jpg)

---

### 13. Child world — first day

After **Create adventure world**, the child sees “Hi {name}!” and **Grow a bean!**. One primary tap: **YES!**. Ages 3–5 do not see **Explore** or **I'm Bored!** yet. **My Garden** is always there.

![First YES](docs/readme/21-child-first-yes.jpg)

That first **YES!** stays the bean until that mission is saved. Then it is never the automatic first-day offer again.

### 14. Little Explorer (ages 3–5)

Larger type and targets. One next mission. No Explore / I'm Bored!.

![Little Explorer](docs/readme/22-child-little-explorer.jpg)

### 15. Growing Explorer (ages 6–8)

“Want to try this?” plus **YES!**, then **Explore**, **My Garden**, and **I'm Bored!**. The map strip under the card is another way into a place.

![Growing Explorer](docs/readme/23-child-growing-explorer.jpg)

Coming back mid-mission, the card says **Keep Going!** instead of **YES!**.

### 16. My Garden

`/en/child/garden` — look-only living world. Completions add souvenirs (bean plant, drawings). No number, sparrow score, coins, or streaks.

![Child garden](docs/readme/24-child-garden.jpg)

### 17. Explore

`/en/child/world` — tap a place on the map.

![Explore map](docs/readme/25-child-explore-map.jpg)

A place (example: Think) asks one short question and offers one big mission, sometimes **Another one**.

![Think place](docs/readme/26-child-think-place.jpg)

### 18. I'm Bored!

`/en/child/bored` (ages 6–8). Noor asks **What do you want?** Tap **Build**, **Move**, **Help**, **Make**, or **Outside**. Bustan starts one matching mission.

![I'm Bored](docs/readme/27-child-bored.jpg)

### 19. Picture play — Grow a bean

`/en/child/mission/nature-grow-bean`

1. Hear **Tap the soil.**
2. Tap the soil, then the pot.
3. Tap the bean, then the pot.
4. Tap the water, then the pot.

Wrong order gets a kind “Not yet” — no red X, no score.

![Bean play start](docs/readme/28-play-bean-start.jpg)

When the pot is planted, a short cheer, then **Now YOU try!**.

![Now YOU try](docs/readme/29-play-bean-now-you-try.jpg)

Other picture plays use the same grammar:

| Mission          | Child title           | What they do on screen                          |
| ---------------- | --------------------- | ----------------------------------------------- |
| Grow a Bean      | **Grow a bean!**      | Soil, bean, water into the pot                  |
| Find the Biggest | **Find the Biggest!** | Biggest to smallest                             |
| Find the shadow  | **Find the shadow!**  | A colored picture and its dark silhouette       |
| Build a Bridge   | **Build a bridge!**   | Left book, right book, plank, then test         |

Also in the catalog: matching pairs, stretches, noticing, cloud-watch. Same loop after play.

![Find the shadow](docs/readme/35-play-find-the-shadow.jpg)

![Find the Biggest](docs/readme/36-play-find-the-biggest.jpg)

![Build a bridge](docs/readme/37-play-build-a-bridge.jpg)

Cards in Find the shadow start face-down. Tap one, then its matching shadow.

### 20. Leave the screen

**Now YOU try!** shows three materials and three real steps. Bean: **Go grow your bean!**. Other missions: **Go do it!**.

![Away materials](docs/readme/30-away-materials.jpg)

After that tap, the screen goes quiet so the device can be put down.

![Away waiting](docs/readme/31-away-waiting.jpg)

After a short wait (longer for ages 3–5), **I'm Back!** appears.

![I'm Back](docs/readme/32-away-im-back.jpg)

### 21. Reflect

**How was it?** — Loved it / Good / Tricky. **Draw it for the garden!** Optional parent notes stay on the parent side. Save with **I'm done!**.

![Reflect](docs/readme/33-reflect-faces-draw.jpg)

### 22. Growth reveal

**Look! It grew!** then **See your garden**. That is the souvenir, not a score.

![Growth reveal](docs/readme/34-growth-reveal.jpg)

### 23. House icon and Parents

On an open mission, the house asks **Go Home?** — **Go Home** or **Stay**. The adventure stays saved.

![Go Home](docs/readme/38-go-home-confirm.jpg)

**Parents** in the child header is a gate. No PIN: a small addition. With a PIN: four digits.

![Parent gate math](docs/readme/39-parent-gate-math.jpg)

![Parent gate PIN](docs/readme/40-parent-gate-pin.jpg)

### 24. Do not deep-link a second mission

If Grow a bean is already open, visiting `/child/mission/think-shadow-shapes` returns to the bean play (sometimes after **Misk is finding your adventure…**). Start a new mission from the child world, Explore, or I'm Bored!.

![Resume the open mission](docs/readme/41-mission-resume-redirect.jpg)

`/en/child/away` recovers to the active away mission, or explains that none is waiting. The real away screen is `/en/child/mission/[id]/away`.

## Locales

Routes are locale-prefixed (`localePrefix: "always"`). English is the default when the browser language is not one of the eleven above. Arabic and Urdu are RTL. Rules: [docs/localization.md](docs/localization.md).

## Search (SEO)

Indexable: home, `/parents` landing, `/about`, public `/activities` (categories, ages, featured missions), guides, Ramadan.

`noindex`: Child Mode, onboarding, parent dashboards (`/home`, `/now`, `/garden`, `/settings`, `/help`), signed-in Library (`/parents/activities`), `/dev`.

Set `NEXT_PUBLIC_SITE_URL` (no trailing slash) before deploy. Optional `NEXT_PUBLIC_GSC_VERIFICATION`. `/sitemap.xml`, `/robots.txt`. Notes: [docs/seo.md](docs/seo.md).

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

In `npm run dev` only, **QA tools** sits bottom-right on parent and marketing pages (hidden on every `/child` route). Fixtures A–H: A new family, B Lina age 5, C Yusuf age 8 with garden, E–G bean mid-mission, H PIN `1357`.

QA notes: [docs/qa-checklist.md](docs/qa-checklist.md), [docs/pre-qa-readiness.md](docs/pre-qa-readiness.md), [docs/qa-report.md](docs/qa-report.md).

Give a child the device without explaining the UI: [docs/child-play-test.md](docs/child-play-test.md).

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

See [docs/architecture.md](docs/architecture.md).

- `src/app/[locale]` — pages
- `src/i18n` — locales, routing, fonts
- `src/domains` — business rules
- `src/components/child/play` — child interactions
- `src/shared` — tokens, storage schema, test factories
- `docs/decisions` — ADRs

Domain rules are pure Vitest functions. Playwright covers mission flow, persistence, reduced motion, and `/en/...` paths.

## Accessibility, privacy, Islamic copy

Parents can reduce motion, raise contrast, enlarge text, and mute voice or sound. Reduced motion still completes the loop. Audio is never required.

Child data stays in this browser. Nickname only. No public profiles, child chat, or ads.

Child Mode shows Islamic copy only when `contentReviewStatus === "approved"` and sources are present. CI: `npm run validate:islamic-content`.

Do not add streaks, loot, coins, child rankings, or a numeric garden score. See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

MIT. See [LICENSE](LICENSE).
