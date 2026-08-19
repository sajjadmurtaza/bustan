# Progress and Localization Quality Design

**Date:** 2026-08-19  
**Status:** Approved in chat; awaiting written-spec review  
**Scope:** Garden progress, completion rewards, parent visibility, and all 14 published locales

## Goal

Every real-world mission completion must produce an unmistakable, lasting child-facing memory, and parents must see the same progress without scores, streaks, or pressure. Every published translation must preserve the English source's meaning, audience, action, and tone; structural completeness alone must no longer be presented as language quality.

## Product principles

- Reward real-world action, not screen time.
- Show one immediate change after every completion.
- Preserve every completion as a calm illustrated memory, even after the world scene reaches its visual capacity.
- Keep larger garden transformations as occasional surprises.
- Derive progress from canonical completions so existing families never lose or reset progress.
- Use English as the semantic source, not as a word-order template.
- Distinguish machine-assisted comparison from fluent native approval.
- Keep all currently supported locales available, as requested.

## Existing behavior and problems

The application records completions correctly and redirects a child from reflection to a growth reveal and then the garden. Selected activities already create persistent objects such as a bean plant, bridge, flowers, bird, workshop gear, flag, or latest drawing.

Generic garden growth, however, changes only after three completions in a category. A completion can therefore show “Look! It grew!” while the following garden looks unchanged. The parent garden passes only aggregate levels into `LivingWorld`, so it does not show the same personalized memories as the child garden.

Localization validation currently proves key parity, non-empty values, placeholder parity, and absence of selected English phrases. It cannot prove semantic equivalence, natural phrasing, age suitability, or cultural appropriateness. Locale files contain literal translations that pass all existing checks.

## Considered approaches

### 1. Increase the existing garden level after every completion

This is simple but makes major world growth too fast, eventually reaches a visual cap, and loses the meaning of individual activities. It does not provide a permanent record for every completion.

### 2. Store a new reward object when each mission completes

This supports explicit rewards but introduces migration and synchronization risk. Existing completions would need backfilling, and a failed write could leave completion and reward state inconsistent.

### 3. Derive a progress snapshot and memory trail from completions — selected

This keeps `Completion[]` as the source of truth. Every completion deterministically produces an illustrated memory; special activities retain bespoke objects. The world still evolves at milestones, while a child-friendly memory trail can grow without pretending the scene has unlimited space. Existing progress appears automatically.

For localization, the selected approach is a full semantic comparison of every locale against English plus source fingerprints and honest review levels. Hiding languages was rejected by the requested product policy. Blind word-for-word replacement was rejected because it repeats the current failure mode.

## Garden progress architecture

### Canonical progress snapshot

Add a focused garden-progress domain module that derives a `GardenProgressSnapshot` from:

- child ID;
- canonical completions;
- activity catalog;
- locale-independent reward definitions.

The snapshot contains:

- completion counts by category;
- existing garden levels and parent-facing stages;
- the existing `WorldMemory` state;
- an ordered `GardenMemory[]`, newest first;
- the latest memory for immediate highlighting;
- total completed real-world missions.

Each `GardenMemory` contains a stable completion ID, activity ID, category, completion date, reward kind, optional drawing URL, and translation keys for its accessible label and celebration sentence. It contains no translated prose.

### Deterministic reward resolution

Special activities keep explicit rewards:

- growing a bean → bean plant;
- cardboard bridge → bridge;
- kindness activities → kindness flowers;
- a completion with a drawing → framed drawing;
- nature discovery activities → bird or nature detail;
- existing activity-specific keepsakes remain represented.

Every other completion receives a deterministic category-themed memory. The category pools are stable and finite in illustration type but instances remain individually represented in the memory trail:

- Think: book, flag, star map;
- Build: gear, tool mark, wooden piece;
- Nature: leaf, sprout, flower;
- Move: stepping stone, ribbon, kite;
- Create: paint mark, picture frame, bunting;
- Deen: lantern, kindness flower, peaceful light.

Reward choice is derived from the completion's position within its category, not random state. Re-rendering, reloading, or changing locale produces the same memory.

### Child completion flow

After reflection is saved:

1. Record the canonical completion exactly once.
2. Derive its `GardenMemory`.
3. Stash only the completion ID for the one-time reveal.
4. Navigate to the child garden.
5. Render a localized, reward-specific growth reveal.
6. Continue to the full garden with the new object highlighted.
7. Show the newest illustrated memory first in a horizontally scrollable memory trail.

The reveal and garden must use the same derived memory. Generic claims such as “It grew” are fallbacks only; the normal path names what changed.

Refresh, device sleep, duplicate taps, and direct garden navigation must not duplicate or lose a memory. Reduced-motion users receive the same semantic feedback without large animation.

### World growth and visual capacity

The main world keeps milestone growth every three category completions. This preserves anticipation and prevents clutter. Every completion is nevertheless permanent in the memory trail, so “one mission, one visible memory” remains true after the main scene reaches a practical visual limit.

The world may render a bounded selection of recent/category-representative decorations. The trail is the complete visual history and must not be described as points, badges, levels, or a streak.

### Parent garden

The parent garden consumes the same snapshot and passes the same `WorldMemory` into `LivingWorld`. It shows:

- the child's personalized world;
- category stages in calm language;
- the newest change and recent memory trail;
- a plain summary such as “Three real-world activities explored this week.”

It must not show grades, rankings, failure language, missed-day pressure, or an incentive to maximize completions.

### Compatibility and data safety

No completion schema migration is required because all new progress is derived. Existing completion deduplication remains authoritative. Unknown or removed activity IDs are ignored safely and reported only in development diagnostics. Invalid drawing URLs fall back to the category reward illustration.

## Localization architecture

### Semantic comparison standard

English remains the canonical semantic source. Every non-English leaf is compared using four dimensions:

1. **Meaning:** the same promise, fact, or safety instruction;
2. **Audience:** child, parent, public visitor, or assistive-technology user;
3. **Action:** the same requested or described action;
4. **Tone:** calm, encouraging, concise, and culturally appropriate.

Natural sentence structure takes priority over mirroring English syntax. Child copy uses short, speakable sentences suitable for ages 3–8. Parent and public copy may be fuller but must remain plain. Accessibility labels describe the control's action rather than its appearance.

### Review order

All locale namespaces remain in scope, with risk-based execution order:

1. child actions, recovery, celebration, and garden copy;
2. activity instructions, materials, and safety text;
3. parent onboarding, today view, settings, privacy, and garden copy;
4. errors and accessibility labels;
5. public and marketing copy;
6. lower-risk descriptive activity fields.

Arabic and Urdu preserve correct RTL behavior. Islamic terms follow the existing terminology policy. Qur'an Arabic is never altered or generated. Approved cited scripture translations remain governed by the Islamic-content review status and are not silently rewritten.

### Review metadata and source drift

Add translation-review metadata per locale and namespace:

```ts
type TranslationReview = {
  locale: SupportedLocale;
  namespace: MessageNamespace;
  englishSourceHash: string;
  level: "machine_compared" | "native_approved";
  comparedAt: string;
};
```

The source hash is computed from a stable, sorted representation of the English namespace. Validation fails when English changes but a locale still claims comparison against the old hash. A script regenerates metadata only when the associated translations have actually been compared.

The implementation may mark this pass `machine_compared`; it must never mark a language `native_approved` without a fluent human reviewer. Product UI does not need to expose this internal distinction in the first release, but documentation and validation reports must use it honestly.

### Translation quality checks

Automated checks continue to enforce:

- exact key and value-kind parity;
- placeholder and ICU token parity per key;
- no unexpected empty values;
- no untranslated English outside an allowlist;
- current English source hashes;
- locale-specific terminology invariants;
- RTL direction for Arabic and Urdu;
- safe child-action and safety-copy length warnings;
- valid JSON and activity coverage.

Automation cannot certify fluency. The repository therefore includes a generated comparison report listing every locale, namespace, source hash, review level, and any warnings. Native approval remains a separate human act.

## Components and files

Expected focused additions and modifications include:

- `src/domains/garden/garden-progress.ts` and unit tests;
- reward definitions under `src/domains/garden/`;
- `src/components/child/play/growth-reveal.tsx`;
- `src/components/world/living-world.tsx`;
- a shared illustrated garden-memory trail component;
- child and parent garden pages;
- `src/domains/garden/just-grew.ts`, reduced to completion identity;
- all `src/i18n/locales/{locale}/*.json` files as comparison requires;
- translation review metadata and validation helpers;
- `scripts/validate-i18n.ts` and focused tests;
- localization documentation and terminology guidance.

Large components must not absorb the new derivation logic. Domain modules produce snapshots and reward descriptors; UI components only render them.

## Error handling

- Missing completion: skip the one-time reveal and show the normal garden.
- Missing activity: omit that memory without breaking the page.
- Missing reward translation: fail validation before production; development shows the key through the existing i18n behavior.
- Invalid drawing: render the category fallback illustration.
- Stale translation source hash: fail localization validation and identify the affected locale/namespace.
- Duplicate completion transition: existing idempotency remains responsible; snapshot derivation also deduplicates canonical completion identity.

## Testing strategy

### Unit tests

- every valid completion produces exactly one stable memory;
- existing completions produce memories without migration;
- duplicate completions follow canonical deduplication rules;
- special activity rewards resolve correctly;
- fallback rewards are deterministic;
- snapshots isolate children and ignore incomplete outcomes;
- latest and ordered memories are correct;
- English source hashes are stable and detect drift;
- placeholders are compared per key, not only in aggregate;
- review levels cannot claim native approval without explicit metadata.

### Component tests

- child and parent render the same personalized world state;
- memory trail renders all memories and highlights the newest;
- reward-specific reveal has one primary action;
- invalid drawing uses a safe fallback;
- decorative rewards are not focusable;
- interactive memories have useful accessible names;
- reduced motion preserves content and navigation.

### End-to-end tests

- complete a generic mission → exact new memory appears after reveal and remains after reload;
- complete a special mission → matching permanent object appears;
- old completion fixtures populate the new trail;
- parent sees the same new memory as the child;
- repeated taps do not duplicate progress;
- language switching preserves progress and changes the reward wording;
- representative desktop/mobile and LTR/RTL journeys avoid overflow;
- every locale loads child garden, parent garden, mission, away, reflection, and public routes without raw keys.

### Content verification

- run the semantic comparison report for all 13 non-English locales;
- manually inspect high-risk child actions and safety copy;
- preserve Islamic review safeguards;
- run the full repository verification and production build.

## Rollout and completion criteria

The work is complete when:

- every historical and new completed mission has a deterministic garden memory;
- the newest memory is unmistakable in the child reveal and garden;
- child and parent views agree;
- reloads and locale switches preserve the same progress;
- all non-English namespaces have current English source hashes and at least `machine_compared` status;
- no language is represented as native-approved without human approval;
- all unit, component, i18n, accessibility, browser, and production-build checks pass;
- no existing family data migration or reset is required.

## Non-goals

- cloud synchronization or accounts;
- competitive points, streaks, rankings, or grades;
- unlimited simultaneous objects in the main world scene;
- claiming native fluency from automated checks;
- rewriting Qur'an Arabic or bypassing Islamic-content approval;
- age-specific content variants beyond making the shared copy suitable for ages 3–8.
