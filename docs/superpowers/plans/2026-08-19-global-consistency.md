# Global Consistency Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make Bustan one product — shared shells, tokens, localization, and mission state — without a big-bang rewrite.

**Architecture:** Keep the current domain + App Router split. Pages compose existing shells (`ChildShell`, `ParentAppLayout`/`ParentShell`, `PublicFrame`). Mission rules stay in `missionService` / `mission-machine`. Picture Play stays a `digitalDemo.kind` registry in `DigitalDemoPlay`. Copy stays in `src/i18n/locales/{locale}/*.json`. New UI is extract-and-reuse of a pattern that already works, not a second design system.

**Tech Stack:** Next.js App Router, React 19, TypeScript, Tailwind 4, next-intl (11 locales), Vitest, Playwright.

## Global Constraints

- No big-bang rewrite. Priority: shared behavior → localization → shared components → mission data → visual polish.
- Child CTAs: `ChildPrimaryAction` only. One primary action per child screen.
- Parent CTAs: `ParentButton` variants only (`primary` | `navy` | `secondary` | `quiet`).
- Tokens only in `src/shared/design/tokens.ts`. Do not add a second styling library.
- No user-facing string in TS/TSX, including `aria-label`. Keys must exist in all 11 locales. `npm run validate:i18n` stays green.
- Dates/times via `formatDayTime(minute, locale)` or `toLocaleDateString(locale)`.
- Mission state: `missionService` + `parentOrientation` only.
- Picture Play: data + `digitalDemo.kind`. New kinds are reusable plays, not pages.
- Do not flatten parent/child/public into one look. Share tokens and philosophy; keep three shells.
- Daily law already lives in `.cursor/rules/bustan-consistency.mdc` and `.cursor/rules/bustan-i18n.mdc`.

---

## Consistency audit (2026-08-19)

### Already in place (do not rebuild)

| Requirement | Existing owner |
|---|---|
| Child shell + nav | `src/components/child/child-shell.tsx` |
| Parent shell + nav | `src/components/parent/parent-shell.tsx`, `parent-app-layout.tsx` |
| Public shell | `src/components/public/public-frame.tsx` |
| Child primary CTA | `src/components/child/play/child-primary-action.tsx` |
| Parent button variants | `src/components/parent/parent-button.tsx` + `parentAction` tokens |
| Design tokens | `src/shared/design/tokens.ts` |
| Mission machine | `src/domains/missions/model/mission-machine.ts` |
| Parent state labels | `src/domains/mission/parent-orientation.ts` + `ActiveMissionPanel` |
| Dual titles | `ChildSees`, `useLocalizedActivity` |
| Picture Play registry | `src/components/demos/digital-demo.tsx` |
| Shared away / reflect | `src/app/[locale]/child/mission/[id]/away/page.tsx`, `reflect/page.tsx` |
| Locale key parity | `scripts/validate-i18n.ts` (`npm run validate:i18n`) |
| Locale-aware clock | `formatDayTime` in `src/domains/family-day/day-plan.ts` |
| RTL day arrows | `src/components/parent/day-strip.tsx` (`rtl:-scale-x-100`) |
| Timeline pieces | `FamilyTimeline`, `DayStrip`, `ChildSwitcher` |

### Gaps to fix (priority order)

1. **Duplicated UI patterns** — Library and Right now each inline a mission card (title, child-sees, description, start). Home uses `ActiveMissionPanel`. Extract `ParentMissionCard` after tests exist.
2. **Hard-coded user-facing strings** — Public pages: `about/page.tsx`, `ramadan/page.tsx`, `guides/[slug]/page.tsx`, `activities/[slug]/page.tsx` (section headings in English). Seed still stores English `title` / `childTitle`; locales overlay them (acceptable until a key-only catalog).
3. **Inconsistent buttons** — `src/shared/components/ui/button.tsx` is a second parent button (used only by `error.tsx`). Fold into `ParentButton`. Several parent/public links still paste `parentAction.primary` instead of a shared `ParentLink`.
4. **Inconsistent cards** — Library/Now warm cards are copy-pasted `surface.warm` markup, not one component.
5. **Child Mode layouts** — Offer / Keep Going / Away / Reflect / Garden already share chrome. Place page (`child/place`) uses a custom yellow CTA instead of `ChildPrimaryAction`.
6. **Parent Mode layouts** — Home is timeline-first; Now/Library still look like the old card stack. Fine as two jobs; cards must still be the same primitive.
7. **Duplicate state logic** — Canonical machine exists. Do not add another. `visitMissionIntent` is the only URL recovery.
8. **Missing localization keys** — Public section headings (above). Material names on Away are seed English. Timeline times are localized; weekday labels on the date line use `toLocaleDateString` (good).
9. **RTL problems** — Day-strip arrows flip. Audit Picture Play and garden after public-copy work. Prefer `start`/`end` on any new CSS.
10. **Mission-specific code that should be data** — `DigitalDemoPlay` special-cases `nature-cloud-watch`. `life-choice` specs are data-driven (good). Cloud play should be a `kind`, not an id check.

---

## File map

| File | Role |
|---|---|
| `.cursor/rules/bustan-consistency.mdc` | Daily composition law |
| `.cursor/rules/bustan-i18n.mdc` | Daily localization law |
| `src/shared/design/tokens.ts` | Visual tokens only |
| `src/components/parent/parent-button.tsx` | Parent/public button |
| `src/components/parent/parent-link.tsx` | Same variants for `Link` (create in Task 2) |
| `src/components/parent/parent-mission-card.tsx` | Shared library/now card (create in Task 3) |
| `src/components/child/play/child-primary-action.tsx` | Only child primary CTA |
| `src/domains/missions/model/mission-machine.ts` | Only mission lifecycle |
| `src/i18n/locales/*/public.json` or existing marketing namespaces | Public headings |
| `scripts/validate-i18n.ts` | Key parity |

Do not create `components/common/Button` + `GreenButton` + `HomeButton`. Do not invent `EverythingCard`.

---

### Task 1: Kill the second button

**Files:**
- Modify: `src/app/[locale]/error.tsx`
- Delete: `src/shared/components/ui/button.tsx` after zero imports remain
- Test: `tests/e2e/homepage.spec.ts` (error path if present) or add `tests/e2e/routes-smoke.spec.ts` assertion that `/en/missing` or error boundary still has a localized retry

**Interfaces:**
- Consumes: `ParentButton` `{ variant?: "primary" \| "navy" \| "secondary" \| "quiet" }`
- Produces: one parent/public button primitive

- [ ] **Step 1: Write a failing grep-style unit that lists Button imports**

Add `src/shared/components/ui/button.test.ts` that will be deleted, or a small `src/components/parent/parent-button.test.ts`:

```ts
import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { globSync } from "node:fs";

it("does not import the unused shared Button", () => {
  const files = ["src/app/[locale]/error.tsx"];
  for (const file of files) {
    expect(readFileSync(file, "utf8")).not.toMatch(
      "@/shared/components/ui/button",
    );
  }
});
```

- [ ] **Step 2: Run it and confirm it fails on `error.tsx`**

Run: `npx vitest run src/components/parent/parent-button.test.ts`

- [ ] **Step 3: Switch `error.tsx` to `ParentButton` + `t()` for the label; delete `button.tsx`**

- [ ] **Step 4: Re-run the test and `npx vitest run src/components/parent/parent-button.test.ts`**

Expected: PASS. `rg shared/components/ui/button src` is empty.

- [ ] **Step 5: Commit**

```bash
git add src/app/[locale]/error.tsx src/shared/components/ui/button.tsx src/components/parent/parent-button.test.ts
git commit -m "refactor: use one parent button primitive"
```

---

### Task 2: Localize leftover public English headings

**Files:**
- Modify: `src/app/[locale]/about/page.tsx`, `ramadan/page.tsx`, `guides/[slug]/page.tsx`, `activities/[slug]/page.tsx`
- Modify: `src/i18n/locales/{en,ar,ur,ja,de,fr,es,hi,bn,tr,id}/` marketing/public namespaces already used by those pages (read each page's `useTranslations` before adding keys)
- Test: `npm run validate:i18n`

**Interfaces:**
- Consumes: existing next-intl namespaces on those pages
- Produces: no raw `<h2>Why children enjoy it</h2>` in `src/app`

- [ ] **Step 1: Add a failing check in `scripts/validate-i18n.ts` or a vitest that scans `src/app` for those exact English headings**

```ts
it("does not hard-code public section headings", () => {
  const banned = [
    "Why children enjoy it",
    "Who it is for",
    "Not a ruling guide",
    "Activities in this guide",
  ];
  const source = readFileSync("src/app/[locale]/about/page.tsx", "utf8");
  for (const line of banned) {
    expect(source.includes(line)).toBe(false);
  }
});
```

Widen the file list to the four pages above.

- [ ] **Step 2: Run the test — FAIL on current headings**

- [ ] **Step 3: Move each heading to the page's locale namespace; replace JSX with `t("…")`. Add the same keys to all 11 locales.**

- [ ] **Step 4: `npx tsx --tsconfig tsconfig.json scripts/validate-i18n.ts` and the new test — both PASS**

- [ ] **Step 5: Commit**

```bash
git commit -m "fix: localize public section headings"
```

---

### Task 3: Shared parent mission card

**Files:**
- Create: `src/components/parent/parent-mission-card.tsx`
- Modify: `src/app/[locale]/parents/now/page.tsx`, `src/app/[locale]/parents/activities/activities-library-page.tsx`
- Reuse: `ChildSees`, `StartOrReplace`, `surface.warm`, `CategoryScene` / `ListPicture`
- Test: extend `tests/e2e/routes-smoke.spec.ts` — Library still shows Grow a bean and Child sees

**Interfaces:**
- Consumes: `{ activity: Activity; childId: string; reason?: string }`
- Produces: one card used by Now + Library

- [ ] **Step 1: Write a failing e2e that Library and Now both expose `data-testid="parent-mission-card"`**

- [ ] **Step 2: Run `npx playwright test tests/e2e/routes-smoke.spec.ts --project=desktop-chromium -g "library"` — FAIL**

- [ ] **Step 3: Extract the card; replace both call sites. No new state logic.**

- [ ] **Step 4: Re-run the e2e — PASS. Child Mode unchanged.**

- [ ] **Step 5: Commit**

```bash
git commit -m "refactor: one parent mission card on Now and Library"
```

---

### Task 4: Child place uses the shared primary CTA

**Files:**
- Modify: `src/app/[locale]/child/place/[category]/page.tsx`
- Test: existing child place coverage in `tests/e2e/routes-smoke.spec.ts` or `mission-flow.spec.ts`

- [ ] **Step 1: Assert the place featured action is `getByRole("link"|"button")` with the existing child primary classes / test id if you add `data-testid="child-primary-action"` to `ChildPrimaryAction`**

Prefer adding `data-testid="child-primary-action"` on `ChildPrimaryAction` (one place) rather than a new button.

- [ ] **Step 2: FAIL if place still uses the custom yellow `min-h-24` button**

- [ ] **Step 3: Replace place CTAs with `ChildPrimaryAction`. Keep one dominant action.**

- [ ] **Step 4: PASS e2e + visual check at 390px**

- [ ] **Step 5: Commit**

```bash
git commit -m "refactor: child place uses the shared primary action"
```

---

### Task 5: Cloud watch is a demo kind, not an id branch

**Files:**
- Modify: `src/lib/types.ts` (`DigitalDemoKind`), `src/domains/activities/seed.ts` (`nature-cloud-watch`), `src/components/demos/digital-demo.tsx`
- Test: `src/components/demos/digital-demo.test.ts`

- [ ] **Step 1: Extend the existing mapping test so `nature-cloud-watch` is `observe-clouds` (or the current kind name) and `DigitalDemoPlay` has no `activityId === "nature-cloud-watch"`**

- [ ] **Step 2: FAIL**

- [ ] **Step 3: Register the kind in `PLAY`; delete the id special case**

- [ ] **Step 4: PASS `npx vitest run src/components/demos/digital-demo.test.ts`**

- [ ] **Step 5: Commit**

```bash
git commit -m "refactor: register cloud play as a demo kind"
```

---

## Later (do not start until Tasks 1–5 are green)

- ParentLink wrapper for `parentAction` on `<Link>`.
- Key-only mission titles (remove English from `seed.ts` once `activities.json` is the only overlay).
- Localize Away material names.
- Consistency tests: every child page imports `ChildPrimaryAction`; no second mission machine.
- A11y pass: keyboard parent, 48px targets, reduced motion, RTL Picture Play.

## Out of scope

- New styling system or token file beside `tokens.ts`.
- One giant `EverythingCard`.
- Replacing working Picture Play kinds.
- Making parent/child/public look the same.
- Rewriting all 36 missions into a new key tree in one PR.
