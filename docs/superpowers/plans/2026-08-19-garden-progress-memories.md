# Garden Progress Memories Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make every completed real-world mission create an immediate, permanent illustrated memory shared by the child and parent gardens without resetting existing progress.

**Architecture:** Derive one `GardenProgressSnapshot` from canonical completions and the activity catalog. The snapshot supplies milestone world growth, personalized world state, a deterministic memory for every completion, and the latest memory for highlighting; no new persisted progress data or migration is introduced.

**Tech Stack:** Next.js 16.3 App Router, React 19, TypeScript, next-intl, Framer Motion, Vitest, Playwright

**Spec:** `docs/superpowers/specs/2026-08-19-progress-localization-quality-design.md`

## Global Constraints

- Read the relevant guide under `node_modules/next/dist/docs/` before changing App Router code.
- `Completion[]` remains the only persisted source of garden progress.
- Existing completions must appear automatically; no storage migration or reset.
- No points, streaks, grades, rankings, or missed-day pressure.
- Every completion has a persistent memory; the main world retains three-completion milestone growth.
- Special activity rewards take priority, followed by a valid drawing, then deterministic category rewards.
- Child and parent gardens must consume the same derived snapshot.
- All copy uses next-intl keys; all 14 locales receive structural keys in this plan, with semantic rewriting completed by the localization plan.
- Qur'an Arabic and Islamic review status are out of scope and must not change.

---

### Task 1: Canonical Garden Progress Snapshot

**Files:**
- Create: `src/domains/garden/garden-progress.ts`
- Create: `src/domains/garden/garden-progress.test.ts`
- Read: `src/domains/garden/model/garden.ts`
- Read: `src/domains/garden/world-memory.ts`
- Read: `src/lib/types.ts`

**Interfaces:**
- Consumes: `Completion`, `Activity`, `CategoryId`, `gardenForChild`, `categoryCompletionCounts`, `gardenStageFromCount`, and `worldMemory`.
- Produces:

```ts
export type GardenRewardKind =
  | "beanPlant"
  | "bridge"
  | "kindnessFlowers"
  | "bird"
  | "framedDrawing"
  | "book"
  | "flag"
  | "starMap"
  | "gear"
  | "toolMark"
  | "woodPiece"
  | "leaf"
  | "sprout"
  | "flower"
  | "steppingStone"
  | "ribbon"
  | "kite"
  | "paintMark"
  | "pictureFrame"
  | "bunting"
  | "lantern"
  | "peacefulLight";

export type GardenMemory = {
  completionId: string;
  activityId: string;
  category: CategoryId;
  completedAt: string;
  reward: GardenRewardKind;
  drawingUrl?: string;
};

export type GardenProgressSnapshot = {
  counts: Record<CategoryId, number>;
  levels: Record<CategoryId, number>;
  stages: Record<CategoryId, GardenStage>;
  totalCompleted: number;
  memories: GardenMemory[];
  latest: GardenMemory | null;
  world: WorldMemory;
  unknownActivityIds: string[];
};

export function gardenProgressForChild(
  childId: string,
  completions: Completion[],
  activities: Activity[],
): GardenProgressSnapshot;

export function gardenMemoryById(
  snapshot: GardenProgressSnapshot,
  completionId: string,
): GardenMemory | null;

export function reportGardenProgressIssues(snapshot: GardenProgressSnapshot): void;
```

- [ ] **Step 1: Write failing snapshot and reward-resolution tests**

```ts
it("creates one stable newest-first memory for every canonical completion", () => {
  const snapshot = gardenProgressForChild("child-a", [thinkDone, moveDone], ACTIVITIES);
  expect(snapshot.memories.map((item) => item.completionId)).toEqual(["done-move", "done-think"]);
  expect(snapshot.latest?.completionId).toBe("done-move");
  expect(snapshot.totalCompleted).toBe(2);
});

it("keeps special rewards ahead of drawings and uses drawings ahead of fallbacks", () => {
  const snapshot = gardenProgressForChild(
    "child-a",
    [beanWithDrawing, ordinaryCreateWithDrawing],
    ACTIVITIES,
  );
  expect(snapshot.memories.find((item) => item.completionId === "bean")?.reward).toBe(
    "beanPlant",
  );
  expect(snapshot.memories.find((item) => item.completionId === "drawn")?.reward).toBe(
    "framedDrawing",
  );
});

it("derives the same fallback rewards on every render", () => {
  const first = gardenProgressForChild("child-a", repeatedThink, ACTIVITIES);
  const second = gardenProgressForChild("child-a", repeatedThink, ACTIVITIES);
  expect(second.memories).toEqual(first.memories);
});
```

- [ ] **Step 2: Run the focused test and verify RED**

Run: `npm test -- src/domains/garden/garden-progress.test.ts`

Expected: FAIL because `garden-progress.ts` does not exist.

- [ ] **Step 3: Implement canonical filtering, ordering, and deterministic rewards**

```ts
const FALLBACKS: Record<CategoryId, readonly GardenRewardKind[]> = {
  think: ["book", "flag", "starMap"],
  build: ["gear", "toolMark", "woodPiece"],
  nature: ["leaf", "sprout", "flower"],
  move: ["steppingStone", "ribbon", "kite"],
  create: ["paintMark", "pictureFrame", "bunting"],
  deen: ["lantern", "kindnessFlowers", "peacefulLight"],
};

function canonicalKey(completion: Completion): string {
  return `${completion.childId}:${completion.activityId}:${completion.completedAt}`;
}

function rewardFor(
  completion: Completion,
  category: CategoryId,
  categoryIndex: number,
): GardenMemory {
  const special = SPECIAL_REWARDS[completion.activityId];
  const drawing = validDrawingUrl(completion.drawingDataUrl)
    ? completion.drawingDataUrl
    : undefined;
  const reward =
    special ?? (drawing ? "framedDrawing" : FALLBACKS[category][categoryIndex % 3]);
  return {
    completionId: completion.id,
    activityId: completion.activityId,
    category,
    completedAt: completion.completedAt,
    reward,
    drawingUrl: reward === "framedDrawing" ? drawing : undefined,
  };
}
```

Implement `SPECIAL_REWARDS` for the existing bean, bridge, kindness, and nature-discovery activities. Filter by child and `outcome === "completed"`, collect unknown activity IDs, deduplicate with `canonicalKey`, sort ascending to assign category positions, map known memories, then return them newest first. Build levels, counts, stages, and world state with the existing domain functions. `reportGardenProgressIssues` emits one development-only `console.warn` containing the unique unknown IDs and does nothing in production.

- [ ] **Step 4: Add edge-case tests**

```ts
it("isolates children and ignores incomplete, unknown, and canonical duplicates", () => {
  const snapshot = gardenProgressForChild(
    "child-a",
    [ownDone, otherChildDone, notDone, unknownActivity, duplicateOwnDone],
    ACTIVITIES,
  );
  expect(snapshot.memories).toHaveLength(1);
  expect(snapshot.memories[0]?.completionId).toBe(ownDone.id);
  expect(snapshot.unknownActivityIds).toEqual([unknownActivity.activityId]);
});

it("falls back safely when a drawing is not a data image URL", () => {
  const snapshot = gardenProgressForChild("child-a", [invalidDrawing], ACTIVITIES);
  expect(snapshot.memories[0]?.reward).not.toBe("framedDrawing");
  expect(snapshot.memories[0]?.drawingUrl).toBeUndefined();
});
```

- [ ] **Step 5: Run focused tests and commit**

Run: `npm test -- src/domains/garden/garden-progress.test.ts src/domains/garden/garden-service.test.ts src/domains/garden/world-memory.test.ts`

Expected: PASS.

```bash
git add src/domains/garden/garden-progress.ts src/domains/garden/garden-progress.test.ts
git commit -m "feat: derive garden memories from completions"
```

### Task 2: One-Time Reveal by Completion Identity

**Files:**
- Modify: `src/domains/garden/just-grew.ts`
- Modify: `src/domains/garden/just-grew.test.ts`
- Modify: `src/app/[locale]/child/mission/[id]/reflect/page.tsx`
- Modify: `src/app/[locale]/child/garden/page.tsx`
- Create: `src/app/[locale]/child/garden/page.test.tsx`

**Interfaces:**
- Consumes: `gardenProgressForChild()` and `gardenMemoryById()` from Task 1.
- Produces: `JustGrew = { completionId: string }`; child garden resolves the full memory from canonical data.

- [ ] **Step 1: Replace the existing payload expectation with a failing identity-only test**

```ts
it("stores only canonical completion identity", () => {
  const raw = JSON.stringify({ completionId: "done_1" });
  expect(parseJustGrew(raw)).toEqual({ completionId: "done_1" });
  expect(parseJustGrew(JSON.stringify({ activityId: "think-count-spoons" }))).toBeNull();
});
```

- [ ] **Step 2: Run the test and verify RED**

Run: `npm test -- src/domains/garden/just-grew.test.ts`

Expected: FAIL because the current parser requires activity and category.

- [ ] **Step 3: Minimize `JustGrew` and change reflection stashing**

```ts
export type JustGrew = { completionId: string };

export function parseJustGrew(raw: string | null | undefined): JustGrew | null {
  if (!raw) return null;
  try {
    const value = JSON.parse(raw) as Partial<JustGrew>;
    return typeof value.completionId === "string" && value.completionId
      ? { completionId: value.completionId }
      : null;
  } catch {
    return null;
  }
}
```

In reflection, replace the multi-field stash with:

```ts
stashJustGrew({ completionId: completion.id });
```

In the child garden, derive a snapshot first, call `reportGardenProgressIssues(snapshot)`, and resolve:

```ts
const revealMemory = reveal ? gardenMemoryById(snapshot, reveal.completionId) : null;
```

If the completion no longer resolves, clear the one-time value and render the normal garden instead of a broken overlay. Keep `highlightCompletionId` as separate page state; when the child continues, copy `reveal.completionId` into it before clearing session storage and setting `reveal` to null. Pass that ID to the memory trail so the exact new item remains highlighted after the overlay closes.

- [ ] **Step 4: Test Strict Mode persistence and missing-completion recovery**

```ts
it("does not consume identity on a second read", () => {
  stashJustGrew({ completionId: "done_1" });
  expect(readJustGrew()).toEqual({ completionId: "done_1" });
  expect(readJustGrew()).toEqual({ completionId: "done_1" });
});
```

Add a child-garden component test that seeds `{ completionId: "missing" }`, renders the page, and expects the normal garden rather than `GrowthReveal`.

- [ ] **Step 5: Run focused tests and commit**

Run: `npm test -- src/domains/garden/just-grew.test.ts src/app/[locale]/child/garden/page.test.tsx`

Expected: PASS.

```bash
git add src/domains/garden/just-grew.ts src/domains/garden/just-grew.test.ts 'src/app/[locale]/child/mission/[id]/reflect/page.tsx' 'src/app/[locale]/child/garden/page.tsx' 'src/app/[locale]/child/garden/page.test.tsx'
git commit -m "fix: resolve garden reveals from canonical progress"
```

### Task 3: Shared Illustrated Memory Trail

**Files:**
- Create: `src/components/garden/garden-memory-illustration.tsx`
- Create: `src/components/garden/garden-memory-trail.tsx`
- Create: `src/components/garden/garden-memory-trail.test.tsx`
- Modify: `src/i18n/locales/en/child.json`
- Modify: `src/i18n/locales/en/parent.json`
- Modify: all non-English `child.json` and `parent.json` files with structurally corresponding keys

**Interfaces:**
- Consumes: `GardenMemory` and `GardenRewardKind` from Task 1.
- Produces:

```ts
export function GardenMemoryIllustration(props: {
  memory: GardenMemory;
  decorative?: boolean;
}): React.ReactNode;

export function GardenMemoryTrail(props: {
  memories: GardenMemory[];
  latestCompletionId?: string;
  labelFor: (memory: GardenMemory) => string;
  heading: string;
}): React.ReactNode;
```

- [ ] **Step 1: Write failing rendering and accessibility tests**

```tsx
it("renders every memory newest first and marks the latest", () => {
  render(
    <GardenMemoryTrail
      memories={[newest, older]}
      latestCompletionId="done-new"
      heading="Your garden memories"
      labelFor={(memory) => `Memory ${memory.reward}`}
    />,
  );
  expect(screen.getAllByRole("img").map((node) => node.getAttribute("aria-label"))).toEqual([
    "Memory flower",
    "Memory book",
  ]);
  expect(screen.getByTestId("garden-memory-done-new")).toHaveAttribute("data-latest", "true");
});

it("uses a category illustration when a framed drawing is invalid", () => {
  render(<GardenMemoryIllustration memory={invalidDrawingMemory} />);
  expect(screen.getByRole("img")).toBeVisible();
  expect(document.querySelector('[style*="javascript:"]')).toBeNull();
});
```

- [ ] **Step 2: Run the test and verify RED**

Run: `npm test -- src/components/garden/garden-memory-trail.test.tsx`

Expected: FAIL because the components do not exist.

- [ ] **Step 3: Implement focused SVG illustrations and the scrollable trail**

```tsx
export function GardenMemoryTrail({ memories, latestCompletionId, labelFor, heading }: Props) {
  if (memories.length === 0) return null;
  return (
    <section aria-labelledby="garden-memory-heading">
      <h2 id="garden-memory-heading">{heading}</h2>
      <ol className="flex snap-x gap-3 overflow-x-auto pb-2">
        {memories.map((memory) => (
          <li
            key={memory.completionId}
            data-testid={`garden-memory-${memory.completionId}`}
            data-latest={memory.completionId === latestCompletionId ? "true" : undefined}
            className="min-w-28 snap-start rounded-3xl bg-white/90 p-3 shadow-sm"
          >
            <span role="img" aria-label={labelFor(memory)}>
              <GardenMemoryIllustration memory={memory} decorative />
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}
```

Keep illustrations code-native and decorative inside the labelled wrapper. Use `backgroundImage` only for `data:image/png`, `data:image/jpeg`, or `data:image/webp` URLs already accepted by the domain validator.

- [ ] **Step 4: Add reward labels and headings to every locale**

English child keys:

```json
{
  "garden": {
    "memories": "Your garden memories",
    "newMemory": "New in your garden",
    "memory": {
      "beanPlant": "Your bean plant",
      "bridge": "The bridge you built",
      "kindnessFlowers": "Flowers from your kindness",
      "bird": "A bird came to visit",
      "framedDrawing": "Your picture in the garden",
      "book": "A new thinking book",
      "flag": "A discovery flag",
      "starMap": "A map of your ideas",
      "gear": "A workshop gear",
      "toolMark": "A maker mark",
      "woodPiece": "A wooden garden piece",
      "leaf": "A new leaf",
      "sprout": "A new sprout",
      "flower": "A new flower",
      "steppingStone": "A new stepping stone",
      "ribbon": "A movement ribbon",
      "kite": "A kite in the garden",
      "paintMark": "A splash of color",
      "pictureFrame": "A new picture frame",
      "bunting": "Colorful garden flags",
      "lantern": "A peaceful lantern",
      "peacefulLight": "A gentle garden light"
    }
  }
}
```

Parent keys use the same reward meanings under `parent.garden.memory` plus `recentMemories` and `latestChange`. Add natural provisional translations in all 13 non-English locales; the localization plan performs the full semantic pass.

- [ ] **Step 5: Run component and i18n validation, then commit**

Run: `npm test -- src/components/garden/garden-memory-trail.test.tsx`

Run: `npm run validate:i18n`

Expected: PASS.

```bash
git add src/components/garden src/i18n/locales
git commit -m "feat: add illustrated garden memory trail"
```

### Task 4: Reward-Specific Growth Reveal

**Files:**
- Modify: `src/components/child/play/growth-reveal.tsx`
- Create: `src/components/child/play/growth-reveal.test.tsx`
- Modify: `src/app/[locale]/child/garden/page.tsx`
- Modify: all locale `child.json` files under `garden.added`

**Interfaces:**
- Consumes: a resolved `GardenMemory`, `GardenMemoryIllustration`, and localized label/message callbacks.
- Produces: `GrowthReveal({ memory, onContinue })` with one primary action and reward-specific feedback.

- [ ] **Step 1: Write the failing reveal contract tests**

```tsx
it("names and illustrates the exact new memory", () => {
  render(<GrowthReveal memory={bridgeMemory} onContinue={vi.fn()} />);
  expect(screen.getByText("Your bridge is now in the garden!")).toBeVisible();
  expect(screen.getByRole("img", { name: "The bridge you built" })).toBeVisible();
});

it("offers one unmistakable primary action", () => {
  render(<GrowthReveal memory={flowerMemory} onContinue={vi.fn()} />);
  expect(screen.getAllByRole("button")).toHaveLength(1);
  expect(screen.getByRole("button", { name: "See your garden" })).toBeVisible();
});
```

- [ ] **Step 2: Run the test and verify RED**

Run: `npm test -- src/components/child/play/growth-reveal.test.tsx`

Expected: FAIL because the current component accepts activity/category fields and exposes two buttons.

- [ ] **Step 3: Refactor the reveal to one action and one memory source**

```tsx
export function GrowthReveal({ memory, onContinue }: {
  memory: GardenMemory;
  onContinue: () => void;
}) {
  const gardenT = useTranslations("child.garden");
  const growT = useTranslations("child.grow");
  const label = gardenT(`memory.${memory.reward}`);
  return (
    <div data-testid="growth-reveal" className="fixed inset-0 z-[45] flex flex-col">
      <Celebration
        intensity="real-world"
        achievement={memory.completionId}
        category={memory.category}
        activityId={memory.activityId}
        message={gardenT(`added.${memory.reward}`)}
        speakOnStart
      />
      <span role="img" aria-label={label}>
        <GardenMemoryIllustration memory={memory} decorative />
      </span>
      <ChildPrimaryAction arrivalGuard onClick={onContinue} tone="sun">
        {growT("seeWorld")}
      </ChildPrimaryAction>
    </div>
  );
}
```

Remove the tappable souvenir duplicate. Keep character animation decorative and respect reduced motion.

- [ ] **Step 4: Add a localized `added` sentence for every reward and locale**

```json
{
  "garden": {
    "added": {
      "bridge": "Your bridge is now in the garden!",
      "flower": "A new flower opened in your garden!"
    }
  }
}
```

Provide every `GardenRewardKind` key. Sentences must name the specific change; only unexpected missing data may use the existing generic growth sentence.

- [ ] **Step 5: Run focused tests and commit**

Run: `npm test -- src/components/child/play/growth-reveal.test.tsx src/components/garden/garden-memory-trail.test.tsx`

Run: `npm run validate:i18n`

Expected: PASS.

```bash
git add src/components/child/play/growth-reveal.tsx src/components/child/play/growth-reveal.test.tsx 'src/app/[locale]/child/garden/page.tsx' src/i18n/locales
git commit -m "feat: reveal each new garden memory"
```

### Task 5: Shared Child and Parent Garden Snapshot

**Files:**
- Modify: `src/app/[locale]/child/garden/page.tsx`
- Modify: `src/app/[locale]/parents/garden/page.tsx`
- Create: `src/app/[locale]/parents/garden/page.test.tsx`
- Modify: `src/components/world/living-world.tsx` only if a bounded recent-memory highlight prop is necessary

**Interfaces:**
- Consumes: `gardenProgressForChild`, `GardenMemoryTrail`, and existing `LivingWorld`.
- Produces: matching child and parent world/memory views; parent summary uses snapshot counts rather than a new metric.

- [ ] **Step 1: Write a failing parent parity test**

```tsx
it("shows the same personalized world memory and recent keepsake as the child", () => {
  seedCompletedBridgeWithDrawing();
  render(<ParentGardenPage />);
  expect(screen.getByRole("img", { name: /bridge you built/i })).toBeVisible();
  expect(screen.getByText(/one real-world activity explored/i)).toBeVisible();
  expect(screen.queryByText(/points|streak|score/i)).toBeNull();
});
```

- [ ] **Step 2: Run the tests and verify RED**

Run: `npm test -- 'src/app/[locale]/parents/garden/page.test.tsx'`

Expected: FAIL because the parent garden does not pass `WorldMemory` or render memories.

- [ ] **Step 3: Replace separate derivations with one snapshot on both pages**

```tsx
const snapshot = gardenProgressForChild(child.id, completions, activityService.list());

<LivingWorld
  gardenLevel={CATEGORY_IDS.reduce((sum, id) => sum + snapshot.levels[id], 0)}
  childName={child.nickname}
  memory={snapshot.world}
/>

<GardenMemoryTrail
  memories={snapshot.memories}
  latestCompletionId={snapshot.latest?.completionId}
  heading={t("recentMemories")}
  labelFor={(memory) => t(`memory.${memory.reward}`)}
/>
```

On the child page, highlight the one-time reveal completion after continuing; otherwise highlight `snapshot.latest`. On the parent page, render category stages from `snapshot.stages` and a pluralized summary from `snapshot.totalCompleted` or a separately derived weekly total using the existing `weekBalance` helper.

- [ ] **Step 4: Add pluralized parent summary translations**

```json
{
  "garden": {
    "explored": "{count, plural, one {# real-world activity explored} other {# real-world activities explored}}"
  }
}
```

Add placeholder-equivalent forms to all locales. Do not mention points, streaks, missed days, or performance.

- [ ] **Step 5: Run parity, world, and localization tests and commit**

Run: `npm test -- 'src/app/[locale]/parents/garden/page.test.tsx' src/domains/garden/garden-progress.test.ts src/domains/garden/world-memory.test.ts`

Run: `npm run validate:i18n`

Expected: PASS.

```bash
git add 'src/app/[locale]/child/garden/page.tsx' 'src/app/[locale]/parents/garden/page.tsx' 'src/app/[locale]/parents/garden/page.test.tsx' src/components/world/living-world.tsx src/i18n/locales
git commit -m "feat: share garden memories with parents"
```

### Task 6: Browser Journeys and Full Progress Verification

**Files:**
- Modify: `tests/e2e/mission-flow.spec.ts`
- Modify: `tests/e2e/garden-permanence.spec.ts`
- Modify: `tests/e2e/world-and-drawing.spec.ts`

**Interfaces:**
- Consumes: the completed progress feature.
- Produces: regression coverage for generic/special memories, reload permanence, parent parity, and locale switching.

- [ ] **Step 1: Add failing generic-memory and parent-parity journeys**

```ts
test("every generic mission adds a lasting memory shared with the parent", async ({ page }) => {
  await completeMission(page, "think-count-spoons");
  await expect(page.getByTestId("growth-reveal")).toContainText(/book|flag|map/i);
  await page.getByRole("button", { name: /see your garden/i }).click();
  const memory = page.getByTestId(/garden-memory-done_/).first();
  await expect(memory).toBeVisible();
  const label = await memory.getByRole("img").getAttribute("aria-label");
  await page.reload();
  await expect(page.getByLabel(label ?? "missing label")).toBeVisible();
  await page.goto(L("/parents/garden"));
  await expect(page.getByLabel(label ?? "missing label")).toBeVisible();
});
```

- [ ] **Step 2: Run the new browser test and verify RED**

Run: `npm run test:e2e -- tests/e2e/mission-flow.spec.ts --project=desktop-chromium --workers=1`

Expected: FAIL before the final UI wiring is present or if selectors are not exposed.

- [ ] **Step 3: Add permanence, special reward, duplicate-tap, and locale-switch assertions**

```ts
await page.goto("/ar/child/garden");
await expect(page.getByTestId(memoryTestId)).toBeVisible();
await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
await page.goto("/en/child/garden");
await expect(page.getByTestId(memoryTestId)).toBeVisible();
```

Extend existing bean/drawing tests to assert the exact reward and parent copy. Reuse the existing double-tap helper to assert one completion and one memory.

- [ ] **Step 4: Run the affected browser suites**

Run: `npm run test:e2e -- tests/e2e/mission-flow.spec.ts tests/e2e/garden-permanence.spec.ts tests/e2e/world-and-drawing.spec.ts --project=desktop-chromium --workers=1`

Expected: PASS.

- [ ] **Step 5: Run full verification and commit**

Run: `npm run verify`

Run: `npm run test:e2e -- --project=desktop-chromium --workers=1`

Expected: all checks and browser journeys PASS.

```bash
git add tests/e2e/mission-flow.spec.ts tests/e2e/garden-permanence.spec.ts tests/e2e/world-and-drawing.spec.ts
git commit -m "test: verify lasting garden memories"
```
