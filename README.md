# Bustan

A local-first companion for Muslim families. Children ages 3–8 spend a few minutes in an illustrated world, then leave the screen to do something real. Completing a mission can grow their garden. Missed days never reset it. The garden shows growth in the world — souvenirs, drawings, places that look more alive — not a score, coins, or streaks.

**See → Touch → React → Discover → Succeed → Celebrate → Do it for real**

Use Bustan when you want a short on-screen warm-up that sends a child into a real activity — not another thing to watch.

Screenshots below are from `http://localhost:3000` (marketing/parent at desktop width, Child Mode at phone width). English is the walkthrough language. Korean, Mandarin, Russian, Spanish, and Arabic stills are in [Locales](#locales). Recapture with `npx tsx scripts/capture-readme-screens.ts` while `npm run dev` is running. The stills live in `docs/readme/` for GitHub only — `.vercelignore` keeps that folder out of the Vercel upload. They are not in `public/`, so the live site never serves them.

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

| When                                 | What you see                            | What to do                                                                                                  |
| ------------------------------------ | --------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| First visit to the child world       | “Hi {name}!” and **Grow a bean!**       | Tap **YES!**                                                                                                |
| Coming back mid-mission              | **Keep Going!**                         | Tap **Keep Going!** — it resumes the step they left                                                         |
| New offer after the bean is saved    | “Want to try this?” and a mission title | Tap **YES!**                                                                                                |
| During picture play                  | A picture, a short line, a speaker      | Touch what you see. Tap the speaker to hear it again                                                        |
| Play just finished                   | A short cheer, then **Now YOU try!**    | Tap **Now YOU try!**                                                                                        |
| Ready to leave the screen            | 3 materials and 3 steps                 | Tap **Go do it!** (bean: **Go grow your bean!**)                                                            |
| Doing the real thing                 | A quiet waiting screen                  | Put the device down and do it                                                                               |
| After a short wait                   | **I'm Back!**                           | Tap when you return                                                                                         |
| During a mission                     | Four beads on a track (no numbers)      | Ages 6–8 see **Picture / For real / Come back / Garden**. Ages 3–5 see icons; the current bead says **Now** |
| After “I'm Back!”                    | **How was it?** plus **Draw it!**       | Pick a face, draw, tap **I'm done!**                                                                        |
| After “I'm done!”                    | Garden with **Look! It grew!**          | Tap **See your garden** (Back does not reopen the drawing)                                                  |
| Left mid-drawing                     | Resume card                             | **Keep Going!** opens the same drawing screen                                                               |
| Want another place (ages 6–8)        | **Explore**                             | Tap a place on the map, then a mission                                                                      |
| Child is restless (ages 6–8)         | **I'm Bored!**                          | Noor asks **What do you want?** — tap Build, Move, Help, Make, or Outside                                   |
| See the garden                       | **My Garden**                           | Tap it anytime from the child world                                                                         |
| Parent needs settings or the library | **Parents** in the child header         | Enter the 4-digit PIN, or answer the math question if no PIN                                                |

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

| Page                         | What it is                                              |
| ---------------------------- | ------------------------------------------------------- |
| `/en/about`                  | What Bustan is and is not                               |
| `/en/activities`             | Public catalog                                          |
| `/en/activities/think`       | One place (Think, Build, Grow, Create, Move, Character) |
| `/en/activities/age-3-5`     | Ages 3–5 (also `/age-6-8`)                              |
| `/en/activities/grow-a-bean` | One featured mission                                    |
| `/en/guides/…`               | Parent guides                                           |
| `/en/ramadan`                | Ramadan landing                                         |
| `/en/ramadan/activities`     | Ramadan activity list                                   |

![About](docs/readme/04-about.jpg)

![Public activities](docs/readme/05-public-activities.jpg)

![Think category](docs/readme/06-public-category-think.jpg)

![Ages 3–5](docs/readme/07-public-ages-3-5.jpg)

![Grow a bean (public)](docs/readme/08-public-grow-a-bean.jpg)

![Guide](docs/readme/09-public-guide.jpg)

![Ramadan](docs/readme/10-ramadan.jpg)

![Ramadan activities](docs/readme/11-ramadan-activities.jpg)

Opening `/` with an Arabic browser language, or `/ar`, is RTL. The same homepage also exists in Korean, Mandarin, Russian, and Spanish — see [Locales](#locales).

![Arabic homepage](docs/readme/12-home-arabic-rtl.jpg)

### 6. Create a child profile

After signup with no child, you reach onboarding. Required: nickname, age 3–8, interests, typical time, place. Optional: 4-digit parent PIN, hijab, adult nearby. **Create adventure world** opens Child Mode.

![Onboarding](docs/readme/13-onboarding-child.jpg)

### 7. Parent home

`/en/parents/home` is the family day, not a task list. Order on the page:

1. Child name (▾ switcher when there is more than one child) and the date
2. A five-day strip. The selected day is navy. Today is green when it is in the row but not selected. If you page far enough that today leaves the row, **Today** jumps back
3. An open adventure, if there is one (what the child sees, and whether they are on the picture / away / ready to finish)
4. **Today** — a vertical rail of family events with a **Now** marker
5. The next upcoming event can show a **Bustan moment** and **Use idea**. If an adventure is already open, that button reads **Choose something else** and asks before switching. Later events stay a possible moment with no button. Ignore any idea; nothing is late
6. **Add something** to drop in a family moment (title + around what time)

**Right now** (nav) is still “find one unscheduled idea.” **Library** is browse. Header **Start {name}'s Bustan** opens Child Mode.

Nav: **Home**, **Right now**, **Library**, **Garden**, **Settings**, **Help**.

![Parent home](docs/readme/14-parent-home.jpg)

The same family day in Korean is under [Locales](#locales).

### 8. Right now

`/en/parents/now` — heading **Give us something to do**. One safe suggestion for this moment (age, safety, time, place). Dual titles: parent name plus _On your child's screen: “…”_.

![Right now](docs/readme/15-parent-right-now.jpg)

### 9. Library

`/en/parents/activities` — heading **Browse activities**. All 36 missions. Open one for materials, steps, safety, and Islamic notes (child-facing copy only when `contentReviewStatus === "approved"`).

![Library](docs/readme/16-parent-library.jpg)

![Activity detail](docs/readme/17-parent-activity-detail.jpg)

### 10. Parent garden

`/en/parents/garden` — places that are growing vs not yet explored. Derived from completed real-world missions. Not a grade or a score.

![Parent garden](docs/readme/18-parent-garden.jpg)

### 11. Settings

`/en/parents/settings` — family language (all 14 locales), PIN, reduce motion, contrast, text size, voice, tap sounds, world sounds, mute all, speech rate, screen-time reminder.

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

Larger type and targets. One next mission. No Explore / I'm Bored!. Under the header, at most one upcoming family event and its time — not a timeline. Same strip on missions (not on the quiet away screen).

![Little Explorer](docs/readme/22-child-little-explorer.jpg)

### 15. Growing Explorer (ages 6–8)

“Want to try this?” plus **YES!**, then **Explore**, **My Garden**, and **I'm Bored!**. Under the header: the child’s name and a short **Later** list with times (for example `4:30 PM 🏊 Swimming`). Same on missions, Explore, and the garden — not on the quiet away screen. Context only — no checkbox, no due time, no second start. The map strip under the card is another way into a place.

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

The four-bead path sits under the header on every mission screen (not on the quiet away wait). Ages 6–8 see the words; the current bead says **Now**:

![Mission path](docs/readme/42-mission-path.jpg)

1. Hear **Tap the soil.**
2. Tap the soil, then the pot.
3. Tap the bean, then the pot.
4. Tap the water, then the pot.

Wrong order gets a kind “Not yet” — no red X, no score.

![Bean play start](docs/readme/28-play-bean-start.jpg)

When the pot is planted, a short cheer, then **Now YOU try!**.

![Now YOU try](docs/readme/29-play-bean-now-you-try.jpg)

Other picture plays use the same grammar:

| Mission             | Child title                | What they do on screen                            |
| ------------------- | -------------------------- | ------------------------------------------------- |
| Grow a Bean         | **Grow a bean!**           | Soil, bean, water into the pot                    |
| Spoon Hunt          | **Let's Find the Spoons!** | Biggest to smallest spoons                        |
| Find the shadow     | **Find the shadow!**       | A colored picture and its dark silhouette         |
| Build a Bridge      | **Build a bridge!**        | Left book, right book, plank, then test           |
| Organize One Drawer | **Tidy one drawer!**       | Life-choice sequence: Shoes, then Bag, then Leave |

Also in the catalog: matching pairs, stretches, noticing, cloud-watch, and **life-choice** pictures (what first, what do we need). Same loop after play.

![Find the shadow](docs/readme/35-play-find-the-shadow.jpg)

![Find the Biggest](docs/readme/36-play-find-the-biggest.jpg)

![Build a bridge](docs/readme/37-play-build-a-bridge.jpg)

![What first?](docs/readme/43-play-life-choice.jpg)

Cards in Find the shadow start face-down. Tap one, then its matching shadow.

**What first?** (example: Organize One Drawer) is a sequence. The first line is **What should we do first?** Tap **Shoes**, then **Now tap the Bag!**, then **Now tap the Leave!**. Finished beads turn green and stay off. Wrong order gets “Have another look.” The four-bead path sits above this play (ages 6–8 see the words).

### 20. Leave the screen

**Now YOU try!** shows three materials and three real steps. Bean: **Go grow your bean!**. Other missions: **Go do it!**.

![Away materials](docs/readme/30-away-materials.jpg)

After that tap, the screen goes quiet so the device can be put down.

![Away waiting](docs/readme/31-away-waiting.jpg)

After a short wait (longer for ages 3–5), **I'm Back!** appears.

![I'm Back](docs/readme/32-away-im-back.jpg)

### 21. Reflect

**How was it?** — Loved it / Good / Tricky. **Draw it for the garden!** Optional parent notes stay on the parent side. Save with **I'm done!**. The path marks **Come back** as Now (icons + **Now** for ages 3–5).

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

Routes are always locale-prefixed (`/en`, `/ko`, `/zh`, …). English is the default when the browser language is not in this table. Change language in the header switcher or Parent Settings. Child progress does not reset.

| Code | Language         | Native           | Direction | Open                        |
| ---- | ---------------- | ---------------- | --------- | --------------------------- |
| `en` | English          | English          | LTR       | `/en`                       |
| `ar` | Arabic           | العربية          | RTL       | `/ar`                       |
| `bn` | Bengali          | বাংলা            | LTR       | `/bn`                       |
| `fr` | French           | Français         | LTR       | `/fr`                       |
| `de` | German           | Deutsch          | LTR       | `/de`                       |
| `hi` | Hindi            | हिन्दी           | LTR       | `/hi`                       |
| `id` | Indonesian       | Bahasa Indonesia | LTR       | `/id`                       |
| `ja` | Japanese         | 日本語           | LTR       | `/ja`                       |
| `ko` | Korean           | 한국어           | LTR       | `/ko`                       |
| `zh` | Mandarin Chinese | 中文             | LTR       | `/zh` (`html lang=zh-Hans`) |
| `ru` | Russian          | Русский          | LTR       | `/ru`                       |
| `es` | Spanish          | Español          | LTR       | `/es`                       |
| `tr` | Turkish          | Türkçe           | LTR       | `/tr`                       |
| `ur` | Urdu             | اردو             | RTL       | `/ur`                       |

![Korean homepage](docs/readme/44-home-korean.jpg)

![Mandarin homepage](docs/readme/45-home-mandarin.jpg)

![Russian homepage](docs/readme/46-home-russian.jpg)

![Spanish homepage](docs/readme/47-home-spanish.jpg)

Parent Home (family day rail + open adventure) and Settings in Korean:

![Parent home in Korean](docs/readme/48-parent-home-korean.jpg)

![Settings in Korean](docs/readme/49-parent-settings-korean.jpg)

Rules: [docs/localization.md](docs/localization.md). Search metadata, hreflang, and sitemap cover every locale: [docs/seo.md](docs/seo.md).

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
Domain (mission, garden, recommend, family-day, child-play)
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
