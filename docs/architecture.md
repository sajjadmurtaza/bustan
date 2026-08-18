# Architecture

Bustan is a local-first Next.js app. The UI is a thin shell. Domain rules live in plain TypeScript so they can be tested without React.

```text
UI (src/app)
  ↓
Features / composed screens
  ↓
Use cases / domain services
  ↓
Repository interfaces
  ↓
LocalStorage adapter (Zod-validated, versioned)
```

Supabase can later implement the same repository interfaces without rewriting recommendation, garden, or mission rules.

## Dependency direction

```mermaid
flowchart TD
  UI --> Feature
  Feature --> UseCase
  UseCase --> Domain
  UseCase --> Repository
  Repository --> LocalStorageAdapter
```

## Mission lifecycle

```text
not_started → digital_demo → away → ready_to_reflect → completed
```

Invalid jumps throw `InvalidMissionTransitionError`.

## Recommendation rules

Hard constraints never relax: age, safety level, and supervision. Soft filters relax in order: materials, then interest, then location. Variety prefers a different category than the last completed mission.

## Persistence

`localStorage` is read only through `loadStore()`. Invalid JSON or failed envelope validation falls back to an empty store. Schema migrations run on every load. Never ask a family to clear storage after a release.

## Next.js layout

The App Router lives in `src/app` because that is the Next.js `src/` convention. Domain code lives beside it in `src/domains`, `src/shared`, and `src/config`.
