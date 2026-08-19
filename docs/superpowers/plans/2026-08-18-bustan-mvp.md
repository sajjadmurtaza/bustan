# Bustan Local MVP Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Ship a runnable local Next.js demo of Bustan: parent + child modes, 36 activities, living world, resume, garden, and repository-backed localStorage.

**Architecture:** Thin App Router pages call domain services. Services call repositories. One versioned `LocalStore` in `localStorage`. UI never touches storage. Characters share one `CharacterState` enum. Garden levels are `floor(completedCount / 3)`.

**Tech Stack:** Next.js App Router, React, TypeScript, Tailwind CSS, Framer Motion, Vitest.

## Global Constraints

- English UI only; use message keys where copy is centralized.
- No Supabase, no child chat, no ads, no invented Qur’an/hadith.
- Child screens render Islamic copy only when `contentReviewStatus === "approved"`.
- Persistence only through repositories (`schemaVersion: 1`).
- Never reset garden for missed days. No streaks, loot, rankings, or FOMO.
- Touch targets ≥ 48px. Reduced-motion static hero fallback.
- Active child required for all child-facing progress.
- Hard recommendation constraints: age + safety; fallback relaxes materials → interest → location.

---

## File map

```
src/lib/types.ts
src/lib/ids.ts
src/lib/store/local-store.ts
src/lib/store/migrate.ts
src/repositories/*.ts
src/domains/auth/auth-service.ts
src/domains/family/family-service.ts
src/domains/activities/activity-service.ts
src/domains/activities/seed.ts
src/domains/recommendations/recommend.ts
src/domains/mission/mission-service.ts
src/domains/reflection/reflection-service.ts
src/domains/garden/garden-service.ts
src/domains/settings/settings-service.ts
src/domains/settings/parent-gate.ts
src/components/app-provider.tsx
src/components/characters/character.tsx
src/components/world/living-world.tsx
src/components/demos/*.tsx
src/app/**/page.tsx
```

---

### Task 1: Scaffold Next.js + Vitest

- [x] Create Next.js app in `/Users/sajjad/work/others/bustan` with TypeScript, Tailwind, App Router, `src/`
- [x] Add Framer Motion, Vitest, happy-dom
- [x] Add README with `npm run dev` and `npm test`

### Task 2: Types, store, repositories

- [x] Implement types from the spec
- [x] `local-store.ts` load/save/migrate
- [x] Five repositories
- [x] Tests: empty store, round-trip, schema migration, two-child isolation

### Task 3: Domain services + 36 activities

- [x] Auth, family, activities, recommend, mission, reflection, garden, settings, parent gate
- [x] Seed 36 activities (6 per category) with safety fields
- [x] Tests: recommend fallback, age/safety never relaxed, garden `floor(n/3)`, Islamic approved filter, resume status

### Task 4: Parent UI

- [x] `/` homepage with static fallback + optional motion
- [x] `/parents` login/signup
- [x] `/onboarding`
- [x] `/parents/home` family-day timeline + open adventure
- [x] `/parents/activities` filters + detail
- [x] `/parents/garden` `/parents/settings`

### Task 5: Child UI + world

- [x] Shared Character + LivingWorld
- [x] `/child` Resume / Today / Explore / Garden
- [x] Places, mission demo, away, reflect
- [x] Parent gate on leaving child mode
- [x] Five demo kinds + steps-only fallback

### Task 6: Verify

- [x] `npm test`
- [x] `npm run build`
- [x] Three-tap path works locally
