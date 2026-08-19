# Bustan — Local MVP Design

**Date:** 2026-08-18  
**Status:** Current local MVP (parent home is a family day, not a week scorecard)  
**Working name:** Bustan (Arabic for garden)

## 1. Purpose

Bustan is an interactive web platform for Muslim families. Children ages 3–8 spend a few minutes in a living illustrated world, receive a real-world mission, leave the screen, then optionally return to reflect. The garden grows slowly from completed missions. The product must never optimize for time-on-site.

Philosophy: **See → Think → Do → Explore → Reflect → Grow**

Success means the child starts a meaningful activity in three taps, the parent understands the product in one minute, and the child wants to close the screen and do something real.

## 2. Scope

### In MVP

1. Marketing homepage with animated hero and static fallback
2. Local parent signup/login
3. Child profiles plus active-child state
4. Interactive child adventure world
5. Six activity categories as tap-able places
6. 36 seeded high-quality activities (6 per category)
7. Parent activity filters
8. Right Now: one unscheduled suggestion. Home timeline may offer a Bustan moment on an upcoming family event
9. Activity / mission detail with short digital demo
10. Start Real-World Mission + away screen
11. Mission-specific reflection / completion
12. Deterministic My Garden progress
13. Parent home: active mission, family-day timeline, Now marker (context, not a planner)
14. Parent activity feedback
15. Islamic source fields with `contentReviewStatus`
16. Responsive mobile / tablet / desktop
17. Parent PIN gate from Child Mode
18. Resume Adventure across refresh / return
19. Accessibility settings object
20. localStorage schema version + repository layer

### Out of MVP

Supabase, real auth providers, AI activity generator, child-facing generative chat, voice narration files, photo upload, weather API, multi-language UI strings beyond i18n-ready keys, homeschool / teacher accounts, native apps, community features, Rive puppets, advertising, public profiles, child chat.

English only. Architecture keeps translation keys from the start.

## 3. Tech stack

| Layer | Choice |
|---|---|
| App | Next.js App Router, React, TypeScript |
| Style | Tailwind CSS |
| Motion | Framer Motion + original SVG |
| Data | Seeded TypeScript modules + `localStorage` |
| Auth | Local email + password hash in `localStorage` (demo only) |
| i18n | Message-key structure, English copy only |

No backend process. Persistence is hidden behind repositories so Supabase can replace `localStorage` later without rewriting UI.

## 4. Domain architecture

Organize code by domain, not only by page:

```
auth → family/child → activities → recommendations
  → mission state → reflection/completion → garden → settings
```

Suggested folders:

```
src/domains/
  auth/
  family/
  activities/
  recommendations/
  mission/
  reflection/
  garden/
  settings/
src/repositories/
  family-repository.ts
  activity-repository.ts
  progress-repository.ts
  settings-repository.ts
  auth-repository.ts
src/components/
  parent/
  child/
  world/
  characters/
src/app/                # routes only; thin
```

UI never reads or writes `localStorage` directly. Screens call domain services. Domain services call repositories.

### Repositories

| Repository | Owns |
|---|---|
| `authRepository` | Parent account, session |
| `familyRepository` | Family, children, `activeChildId` |
| `activityRepository` | Seeded activities (read-only) |
| `progressRepository` | Completions, garden levels, mission resume fields |
| `settingsRepository` | Accessibility, PIN, screen-time reminder |

Each repository reads/writes one versioned payload. The store root is:

```ts
type LocalStore = {
  schemaVersion: 1
  auth: AuthState
  family: FamilyState
  progress: ProgressState
  settings: SettingsState
}
```

On load, if `schemaVersion` is missing or lower than current, run an explicit migrator. Never silently drop child data.

## 5. Modes and parent gate

**Parent Mode:** calm, premium, information-rich.  
**Child Mode:** illustrated, touch-first, minimal text.

Leaving Child Mode for settings, profile switching, completion notes, or any parent control requires a **parent gate**:

- Default: 4-digit PIN set during onboarding (stored locally, never shown in Child Mode)
- Fallback if PIN unset: simple age challenge (e.g. “What is 12 + 5?”)
- Success unlocks parent routes for the current session until the parent returns to Child Mode
- Failed attempts show a calm retry. No lockout drama. No shame copy

The gate is a domain function: `parentGate.challenge()` / `parentGate.verify(input)`.

## 6. Routes

### Public / parent

| Route | Purpose |
|---|---|
| `/` | Marketing homepage |
| `/parents` | Local signup / login |
| `/onboarding` | 60-second child setup |
| `/parents/home` | Child switcher, date strip, open adventure, family-day rail, optional Bustan moment |
| `/parents/now` | One unscheduled idea for this moment |
| `/parents/activities` | Filters + library |
| `/parents/activities/[id]` | Full card, safety, sources |
| `/parents/garden` | Parent view of active child’s garden |
| `/parents/settings` | PIN, accessibility, soft screen-time reminder |

### Child

| Route | Purpose |
|---|---|
| `/child` | One invitation (YES! / Keep Going!). Ages 3–5: at most one later event + time. Ages 6–8: Later list with times; Explore / I'm Bored! |
| `/child/world` | Illustrated map |
| `/child/place/[category]` | Place + character + 1–3 missions |
| `/child/mission/[id]` | Digital demo (status `demo`) |
| `/child/mission/[id]/away` | Screen finished, go explore (status `away`) |
| `/child/mission/[id]/reflect` | Mission-specific reflection (status `reflect`) |
| `/child/garden` | Growing world |

No `/child/reflect` without an id. Reflection is always `/child/mission/[id]/reflect`.

## 7. Active child

A family has many children and exactly one `activeChildId`.

Every completion, recommendation, garden update, mission resume field, and child-facing setting resolves against the active child. Switching children is a parent-gated action. Child Mode never shows another child’s garden or mission.

If `activeChildId` is missing after login, send the parent to onboarding or a child picker — never into Child Mode.

```ts
type Child = {
  id: string
  nickname: string
  age: number // MVP: 5–8
  avatar: { skin: string; hair: string; hijab: boolean }
  interests: CategoryId[]
  goals: CategoryId[]
  locationPreference: Location
  typicalMinutes: number
  availableMaterials: string[]
  parentAvailable: boolean
}

type FamilyState = {
  children: Child[]
  activeChildId: string | null
}
```

## 8. Mission state and resume

Per active child, persist:

```ts
type MissionStatus = "demo" | "away" | "reflect" | "complete"

type ActiveMission = {
  lastActiveMissionId: string | null
  missionStatus: MissionStatus | null
  missionStartedAt: string | null // ISO timestamp
}
```

Resume rules:

- App open / refresh → if `lastActiveMissionId` and status is `demo`, `away`, or `reflect`, Child Home shows **Resume Adventure** as the primary CTA and routes to the matching screen
- Status `complete` or null → no resume; show a new Today’s Adventure
- Closing the tab never resets garden progress
- Starting a new mission (parent or child) replaces `lastActiveMissionId` only after an explicit “start” action

A typical session: 2–5 minutes demo → away → real world → optional 2–5 minutes reflect.

## 9. Characters and world

Original SVG. Same faces on every screen. Modest clothing. Diverse child avatars (skin, hair, hijab). No DrawKit assets or copies. No cartoon mosque. No decorative or animated Qur’anic text.

| Character | Role | Place | Category |
|---|---|---|---|
| Noor | Main guide + thinking | Home / Thinking Treehouse | `think` |
| Samir | Builder | Inventor Workshop | `build` |
| Lina | Nature | Creation Garden | `nature` |
| Hana | Art / stories | Imagination Studio | `create` |
| Zayd | Movement | Adventure Playground | `move` |
| Amina | Character / deen | Deen Garden | `deen` |
| Misk | Bird companion | Follows child | — |

Shared animation state type used by every character component:

```ts
type CharacterState =
  | "idle"
  | "wave"
  | "point"
  | "think"
  | "celebrate"
  | "build"
  | "plant"
  | "draw"
  | "move"
```

Do not invent per-page animation systems. One character component, one state enum, Framer Motion variants.

World places (tap targets, not a text menu): Home, Thinking Treehouse (`think`), Inventor Workshop (`build`), Creation Garden (`nature`), Imagination Studio (`create`), Adventure Playground (`move`), Deen Garden (`deen`).

Child home prioritizes only three things: Today’s Adventure, Explore the World, My Growing World. Resume Adventure replaces Today’s Adventure when a mission is in progress.

Motion levels:

1. Ambient — clouds, leaves, water, lantern glow, idle breathing
2. Interaction — tap/drag reactions
3. Achievement — short garden growth (a few seconds, rare)

Reduced motion: ambient and achievement become static; interactions may still change layout without continuous animation.

Homepage hero uses the same world at rest as the static fallback (no JS / reduced motion / slow device). Animation is progressive enhancement.

## 10. Activities

36 seeded activities, 6 per category. Age focus 5–8. Each activity is a typed record, not a markdown blob.

```ts
type CategoryId = "think" | "build" | "nature" | "move" | "create" | "deen"
type Location = "indoor" | "outdoor" | "either"
type Difficulty = "easy" | "good" | "challenge"
type SafetyLevel = "low" | "medium" | "high"
type SupervisionRequired = "none" | "nearby" | "hands-on"
type ContentReviewStatus = "draft" | "approved" | "rejected"

type Activity = {
  id: string
  title: string
  description: string
  categoryId: CategoryId
  ageMin: number
  ageMax: number
  durationMinutes: number
  difficulty: Difficulty
  location: Location
  materials: string[]
  materialsWarnings: string[]
  safetyLevel: SafetyLevel
  supervisionRequired: SupervisionRequired
  safety: string
  parentSupport: string
  instructions: string[]
  thinkAboutIt: string[]
  skills: string[]
  reflectionQuestions: string[]
  digitalDemo: DigitalDemo
  islamicConnection: IslamicConnection | null
}

type IslamicConnection = {
  characterTheme: string
  explanation: string
  quran?: { surah: number; ayah: number; arabic: string; translation: string }
  hadith?: { collection: string; reference: string; text: string }
  contentReviewStatus: ContentReviewStatus
}
```

Child-facing screens render Islamic copy only when `islamicConnection` exists **and** `contentReviewStatus === "approved"`. Parent screens may show draft sources as “pending review”. Never generate rulings. Never invent Qur’an or hadith text. Seeded quotations must include full source fields.

```ts
type DigitalDemoKind =
  | "plant-bean"
  | "sort-sizes"
  | "stack-bridge"
  | "match-pairs"
  | "stretch-path"
  | "steps-only"

type DigitalDemo = {
  kind: DigitalDemoKind
  prompt: string
}
```

Unknown or `steps-only` demos show the numbered steps and the Start Real-World button. Demos teach a concept; they do not become the activity.

Safety is structural: `safetyLevel`, `supervisionRequired`, and `materialsWarnings` are required fields. High-safety or hands-on activities always show a parent-help banner before the child can start.

## 11. Recommendations

Input: active child’s `age`, `interests`, `locationPreference`, `typicalMinutes`, `availableMaterials`, `parentAvailable`, recent completions, parent feedback, and variety (avoid the last completed category when another valid category exists).

Hard constraints (never relaxed):

- `ageMin <= child.age <= ageMax`
- `durationMinutes <= typicalMinutes + 10` may be preferred, but time is not a hard safety rule
- If `parentAvailable` is false: exclude `safetyLevel === "high"` and `supervisionRequired === "hands-on"`
- If `child.age <= 6`: exclude `safetyLevel === "high"` even when a parent is available, unless `supervisionRequired === "hands-on"` and `parentAvailable` is true

Fallback order when the filtered set is empty:

1. Relax materials match
2. Relax interest match
3. Relax location preference
4. Keep age and safety

Always prefer a category the child has not done recently. Do not only recommend favorites.

**Right Now** can show why this idea fits the moment. Parent Home does not stack a second recommendation on top of the day rail. A timeline card may offer **Use idea** on the next upcoming event only.

## 12. Reflection and parent feedback

Child reflection at `/child/mission/[id]/reflect`:

- Emoji enjoyment
- Optional short text
- Optional drawing (canvas, stored as data URL, parent-controlled — no camera in MVP)

Parent feedback on the same completion (parent-gated):

- completed / not completed
- loved / okay / did not enjoy
- too easy / good level / too difficult
- lots of help / independent
- optional notes

Child “I did it” and parent `outcome: "completed"` write the same completion record. Either may set `outcome`. Garden growth uses only `outcome === "completed"`.

```ts
type Completion = {
  id: string
  childId: string
  activityId: string
  completedAt: string
  outcome: "completed" | "not_completed"
  enjoyment?: "loved" | "okay" | "did_not_enjoy"
  difficultyFeedback?: "too_easy" | "good" | "too_difficult"
  independence?: "lots_of_help" | "independent"
  notes?: string
  reflectionText?: string
  reflectionEmoji?: string
  drawingDataUrl?: string
}
```

Finishing the reflect screen sets `missionStatus` to `complete` (digital flow finished). That is not the same as garden growth. Garden growth counts only completions with `outcome === "completed"` for that child and category.

## 13. Garden growth

Deterministic. No randomness. No missed-day penalty. No reset. No coins. No streaks. No sibling ranking.

```
approvedCompletions(category) = count of Completion
  where childId = activeChild
    and outcome === "completed"
    and activity.categoryId === category

level(category) = floor(approvedCompletions(category) / 3)
```

Levels are derived, not stored as a source of truth. `progressRepository` may cache them but must recompute from completions. A skipped day does not change the count. `not_completed` never increments the garden.

| Category | Visual growth |
|---|---|
| think | Tree / treehouse |
| build | Workshop tools |
| nature | Birds and plants |
| create | Studio contents |
| move | Trail / river |
| deen | Lanterns |

Message: “Small steps grow into something beautiful.”

Season/weather tint may follow calendar (Ramadan lanterns, etc.) but must not gate progress or create FOMO.

## 14. Settings and accessibility

```ts
type AccessibilitySettings = {
  reducedMotion: boolean
  sound: boolean
  voice: boolean
  highContrast: boolean
  textScale: "normal" | "large"
}

type SettingsState = {
  parentPin: string | null
  accessibility: AccessibilitySettings
  screenTimeReminderMinutes: number | null // soft reminder only
}
```

Parents can mute sound, disable voice, reduce motion, raise contrast, and enlarge child text. No autoplay audio. No loud reward sounds. No casino loops.

## 15. Child safety

- Nickname only. No public profiles. No child-to-child or stranger chat
- No ads. No selling data. No child analytics for advertising
- Parent-controlled account. Parent gate on sensitive actions
- Minimal data, all local in MVP
- Privacy-friendly analytics only if added later, never on child identity

Local email/password is a demo stand-in. Do not treat it as production-grade auth.

## 16. Homepage

Headline: **Grow Curious. Grow Capable. Grow With Deen.**  
Primary CTA: Start Today’s Adventure  
Secondary CTA: For Parents

Sections: less watching / more doing; one small adventure; six areas; Islamic character; 5 minutes → real activity; garden grows.

Hero is the living world. Static fallback must remain beautiful and readable.

## 17. Visual and copy tone

Warm emerald, sky, cream, navy text, coral accents. WCAG contrast. Rounded Nunito-style headings, readable body. Arabic text RTL when shown. Child copy: short, warm, curious. Parent copy: calm, practical, non-judgmental. Never shame screen time.

Touch targets at least 48×48 CSS pixels; primary child actions larger. Obvious Home / Back.

## 18. Implementation order

Build in this domain order so each layer has a testable contract before UI:

1. `schemaVersion` + repository interfaces + in-memory/local adapters
2. Auth (local signup/login/session)
3. Family / child profiles / active child
4. Activity seed + types + filters
5. Recommendations + why + fallback
6. Mission state (start, resume, status)
7. Reflection / completion
8. Garden progression
9. Settings / accessibility / parent gate
10. Parent screens
11. Child world, characters, demos
12. Homepage
13. Polish: reduced motion, empty states, mobile layout

## 19. Testing

- Repository round-trip and schema migration from empty store
- Active child isolation (two children on one family)
- Resume: demo / away / reflect survive reload
- Recommendation never violates age or safety; fallback order is unit-tested
- Garden level is `floor(n / 3)` and does not drop after a skipped day
- Child UI hides Islamic content unless `approved`
- Parent gate blocks `/parents/settings` from Child Mode
- Reduced-motion homepage renders the static hero
- Three-tap path: home → start mission → real-world away

## 20. Non-negotiable product rules

- Do not keep the child on screen after the demo
- Do not use streaks, loot, FOMO, rankings, or infinite feeds
- Do not invent Islamic rulings or unsourced quotations
- Do not reset progress for absence
- Do not compare siblings
- Do not put persistence in React components
- Do not communicate state with color alone
