# Localization Quality Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Semantically compare all 13 non-English locales with English, repair literal or unnatural copy, and make future English-source drift visible without falsely claiming native approval.

**Architecture:** Add pure message-tree comparison and stable source-hash utilities, checked-in namespace review metadata, and comparison/report scripts. Review copy in risk-ordered namespace batches while preserving placeholders, activity structure, RTL behavior, and Islamic-content safeguards.

**Tech Stack:** TypeScript, Node crypto/fs, JSON locale catalogs, next-intl ICU messages, Vitest, Playwright

**Spec:** `docs/superpowers/specs/2026-08-19-progress-localization-quality-design.md`

## Global Constraints

- English is the semantic source, not a word-order template.
- Compare meaning, audience, action, and tone for every translated leaf.
- Child copy must be short and speakable for ages 3–8.
- Keep all 14 currently supported locales available.
- This pass is `machine_compared`; never write `native_approved` without a fluent human reviewer.
- Preserve all interpolation and ICU tokens per key.
- Never rewrite Qur'an Arabic, cited scripture, or Islamic review status as part of general copy editing.
- Arabic and Urdu remain RTL; Simplified Chinese remains `zh-Hans` at the document level.
- The progress-memory plan's new garden keys are included in the comparison.

---

### Task 1: Message Comparison and Source-Review Infrastructure

**Files:**
- Create: `src/i18n/review/message-tree.ts`
- Create: `src/i18n/review/message-tree.test.ts`
- Create: `src/i18n/review/source-hash.ts`
- Create: `src/i18n/review/source-hash.test.ts`
- Create: `src/i18n/review/types.ts`
- Create: `src/i18n/translation-review.json`
- Create: `scripts/export-i18n-comparison.ts`
- Create: `scripts/update-i18n-review.ts`
- Create: `scripts/report-i18n-review.ts`
- Modify: `scripts/validate-i18n.ts`
- Modify: `package.json`
- Modify: `docs/localization.md`

**Interfaces:**
- Consumes: `SupportedLocale`, `MessageNamespace`, and locale JSON trees.
- Produces:

```ts
export type TranslationReviewLevel = "machine_compared" | "native_approved";
export type TranslationReview = {
  locale: Exclude<SupportedLocale, "en">;
  namespace: MessageNamespace;
  englishSourceHash: string;
  level: TranslationReviewLevel;
  comparedAt: string;
  reviewer?: string;
};

export function stableMessageHash(value: unknown): string;
export function flattenMessages(value: unknown, prefix?: string): Map<string, string>;
export function placeholdersByKey(value: unknown): Map<string, string[]>;
export function compareMessageShape(english: unknown, translated: unknown): MessageIssue[];
```

During rollout, `translation-review.json` contains only completed comparisons. The validator checks every present record for a current hash but does not require the full locale/namespace matrix until Task 4 enables completeness after all comparisons exist.

- [ ] **Step 1: Write failing stable-hash and per-key placeholder tests**

```ts
it("hashes equivalent object ordering identically", () => {
  expect(stableMessageHash({ b: "two", a: "one" })).toBe(
    stableMessageHash({ a: "one", b: "two" }),
  );
});

it("detects placeholders moved to the wrong key even when aggregate tokens match", () => {
  const issues = compareMessageShape(
    { welcome: "Hello {name}", count: "Total {count}" },
    { welcome: "Bonjour {count}", count: "Total {name}" },
  );
  expect(issues.map((issue) => issue.code)).toContain("placeholder_mismatch");
});
```

- [ ] **Step 2: Run focused tests and verify RED**

Run: `npm test -- src/i18n/review/message-tree.test.ts src/i18n/review/source-hash.test.ts`

Expected: FAIL because review utilities do not exist.

- [ ] **Step 3: Implement stable sorting, SHA-256 hashing, flattening, and issue reporting**

```ts
import { createHash } from "node:crypto";

function stable(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(stable);
  if (!value || typeof value !== "object") return value;
  return Object.fromEntries(
    Object.entries(value as Record<string, unknown>)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([key, child]) => [key, stable(child)]),
  );
}

export function stableMessageHash(value: unknown): string {
  return createHash("sha256").update(JSON.stringify(stable(value))).digest("hex");
}
```

`compareMessageShape` reports exact key, value-kind, empty-value, and per-key placeholder mismatches. Keep language fluency out of this function.

Add non-blocking report warnings for child strings longer than 120 Unicode code points and activity safety strings longer than 240 code points. These thresholds identify likely UI/reading problems; they do not permit truncating or weakening meaning and do not fail validation by themselves.

- [ ] **Step 4: Implement explicit comparison/update/report commands**

Add package scripts:

```json
{
  "i18n:compare": "tsx --tsconfig tsconfig.json scripts/export-i18n-comparison.ts",
  "i18n:mark-reviewed": "tsx --tsconfig tsconfig.json scripts/update-i18n-review.ts",
  "i18n:report": "tsx --tsconfig tsconfig.json scripts/report-i18n-review.ts"
}
```

Command behavior:

```bash
npm run i18n:compare -- --locale ar --namespace child --output /tmp/bustan-ar-child.tsv
npm run i18n:mark-reviewed -- --locale ar --namespace child --level machine_compared
npm run i18n:report
```

The TSV contains `key`, `english`, and `translation`. The update command accepts only supported non-English locales and known namespaces, computes the current English hash, and upserts a sorted metadata record. It must reject `native_approved` unless `--reviewer` is supplied; this implementation does not supply one. The report prints every locale/namespace, level, and whether its English hash is current.

- [ ] **Step 5: Integrate metadata and per-key comparison into validation**

```ts
const review = reviewFor(locale, ns, translationReviews);
if (!review) errors.push(`${locale}/${ns}: missing translation review metadata`);
if (review && review.englishSourceHash !== stableMessageHash(english[ns])) {
  errors.push(`${locale}/${ns}: translation review is stale`);
}
for (const issue of compareMessageShape(english[ns], actual)) {
  errors.push(`${locale}/${ns}: ${issue.key} ${issue.code}`);
}
```

Initialize `translation-review.json` as an empty array. In this task, validation checks current hashes for records that exist and the report labels absent locale/namespace pairs `pending`; it does not fail merely because rollout is incomplete.

- [ ] **Step 6: Run focused tests, confirm validation reports stale namespaces, and commit**

Run: `npm test -- src/i18n/review/message-tree.test.ts src/i18n/review/source-hash.test.ts`

Expected: PASS.

Run: `npm run validate:i18n`

Expected: PASS with the review report listing every non-English locale/namespace as `pending`.

```bash
git add src/i18n/review src/i18n/translation-review.json scripts/export-i18n-comparison.ts scripts/update-i18n-review.ts scripts/report-i18n-review.ts scripts/validate-i18n.ts package.json docs/localization.md
git commit -m "feat: track translation source review"
```

### Task 2: Child, Common, and Error Copy Across All Locales

**Files:**
- Modify: `src/i18n/locales/{ar,ur,ja,de,fr,hi,bn,tr,es,id,ko,zh,ru}/child.json`
- Modify: `src/i18n/locales/{ar,ur,ja,de,fr,hi,bn,tr,es,id,ko,zh,ru}/common.json`
- Modify: `src/i18n/locales/{ar,ur,ja,de,fr,hi,bn,tr,es,id,ko,zh,ru}/errors.json`
- Modify: `src/i18n/translation-review.json`
- Create: `docs/localization/child-copy-style.md`

**Interfaces:**
- Consumes: comparison tooling from Task 1 and English `child`, `common`, and `errors` namespaces.
- Produces: semantically compared child-facing actions, recovery, celebrations, garden memories, world labels, shared labels, and errors for every locale.

- [ ] **Step 1: Write the child-copy comparison rules**

```md
# Child copy style

- Preserve the action: “Go do it” must tell the child to leave the screen and act.
- Prefer one short spoken sentence; split long literal clauses.
- Use the natural local term for parent/grown-up rather than a gender-specific literal form.
- A garden reward sentence names the object that appeared.
- “Skip” means omit this optional step, not jump physically.
- Recovery copy reassures the child that their exact activity is still available.
- Accessibility labels name the control or result, not decorative appearance.
- Keep Bustan, character names, and approved Islamic terminology consistent with the glossary.
```

- [ ] **Step 2: Export all 39 comparisons and repair every row**

Run for each locale in `ar ur ja de fr hi bn tr es id ko zh ru` and each namespace in `child common errors`:

```bash
npm run i18n:compare -- --locale ar --namespace child --output /tmp/bustan-ar-child.tsv
```

Compare every row on meaning, audience, action, and tone. Repair known literal patterns, including missed-days wording, “quiet PIN,” optional skipping, parent/grown-up terminology, garden growth, away/recovery instructions, and reward-specific copy. Preserve all ICU syntax and placeholders exactly.

- [ ] **Step 3: Mark only completed namespace comparisons**

After finishing each file, run the corresponding command:

```bash
npm run i18n:mark-reviewed -- --locale ar --namespace child --level machine_compared
npm run i18n:mark-reviewed -- --locale ar --namespace common --level machine_compared
npm run i18n:mark-reviewed -- --locale ar --namespace errors --level machine_compared
```

Repeat with each remaining locale. Do not use `native_approved`.

- [ ] **Step 4: Validate structure and review status**

Run: `npm run validate:i18n`

Expected: PASS with `activities`, `parent`, and `public` listed as pending; no child/common/errors structure or placeholder errors.

- [ ] **Step 5: Run LTR and RTL smoke journeys and commit**

Run: `npm run test:e2e -- tests/e2e/keyboard.spec.ts tests/e2e/routes-smoke.spec.ts --project=desktop-chromium --workers=1`

Expected: PASS for existing locale switching and keyboard flows.

```bash
git add docs/localization/child-copy-style.md src/i18n/locales src/i18n/translation-review.json
git commit -m "fix: rewrite child translations for natural meaning"
```

### Task 3: Activity Instructions and Safety Across All Locales

**Files:**
- Modify: `src/i18n/locales/{ar,ur,ja,de,fr,hi,bn,tr,es,id,ko,zh,ru}/activities.json`
- Modify: `src/i18n/translation-review.json`
- Modify: `docs/localization/islamic-terminology.md` only for clarified non-scripture terminology discovered during review

**Interfaces:**
- Consumes: English activities, comparison tooling, seed validation, and Islamic content validation.
- Produces: natural titles, child titles, descriptions, materials, instructions, safety, parent support, prompts, skills, reflections, and non-scriptural explanations.

- [ ] **Step 1: Export each activity namespace and establish immutable protected fields**

```bash
npm run i18n:compare -- --locale ar --namespace activities --output /tmp/bustan-ar-activities.tsv
```

Before editing, record checksums for all fields named `quranArabic`, `quranTranslation`, `quranTranslationSource`, `quranReviewStatus`, `hadithText`, and `hadithReviewStatus`. These fields remain unchanged in this task.

- [ ] **Step 2: Compare and rewrite every activity leaf in risk order**

For every locale, review in this order:

```text
safety → materialsWarnings → instructions → materials → parentSupport →
digitalDemoPrompt → childTitle → title → description → reflectionQuestions →
thinkAboutIt → skills → non-scriptural islamicExplanation
```

Safety text must preserve prohibitions, supervision requirements, ages, quantities, and sharp/hot/allergy hazards. Instructions must preserve sequence and imperative intent. Child titles should sound inviting rather than like literal English headlines.

- [ ] **Step 3: Run protected-content and structure validation before marking review**

Run: `npm run validate:seed`

Run: `npm run validate:islamic-content`

Run: `npm run validate:i18n`

Expected: all three checks PASS; parent/public review pairs remain visibly pending in the report.

- [ ] **Step 4: Mark activity namespaces machine-compared**

```bash
npm run i18n:mark-reviewed -- --locale ar --namespace activities --level machine_compared
```

Repeat for all 13 non-English locales, then run `npm run i18n:report` and verify each activities row is current and `machine_compared`.

- [ ] **Step 5: Run representative mission browser journeys and commit**

Run: `npm run test:e2e -- tests/e2e/mission-flow.spec.ts tests/e2e/mission-loop.spec.ts --project=desktop-chromium --workers=1`

Expected: PASS with no raw keys or broken mission actions.

```bash
git add src/i18n/locales/*/activities.json src/i18n/translation-review.json docs/localization/islamic-terminology.md
git commit -m "fix: clarify localized activity and safety copy"
```

### Task 4: Parent and Public Copy Across All Locales

**Files:**
- Modify: `src/i18n/locales/{ar,ur,ja,de,fr,hi,bn,tr,es,id,ko,zh,ru}/parent.json`
- Modify: `src/i18n/locales/{ar,ur,ja,de,fr,hi,bn,tr,es,id,ko,zh,ru}/public.json`
- Modify: `src/i18n/translation-review.json`

**Interfaces:**
- Consumes: English parent/public namespaces and the comparison tooling.
- Produces: natural setup, today, garden, settings, privacy, help, marketing, guide, and activity-catalog copy.

- [ ] **Step 1: Export parent and public comparisons**

```bash
npm run i18n:compare -- --locale ur --namespace parent --output /tmp/bustan-ur-parent.tsv
npm run i18n:compare -- --locale ur --namespace public --output /tmp/bustan-ur-public.tsv
```

Repeat for every non-English locale.

- [ ] **Step 2: Repair parent copy by product meaning**

Review onboarding and primary actions first, followed by today/mission state, garden interpretation, settings/privacy, help, and secondary descriptions. Replace literal phrases such as “quiet PIN,” “reset to zero,” and gender-specific “ask a father” wording with natural local equivalents that preserve the actual product behavior.

- [ ] **Step 3: Repair public copy without changing product claims**

Preserve these facts exactly:

```text
local-first/device-local progress; no public child profiles; no ads;
screen prompt leads to real-world activity; missed days do not reset progress;
Islamic notes follow review and citation rules; Bustan is not a ruling guide.
```

Do not invent cloud backup, professional endorsements, educational outcomes, or native-translation approval. Use natural headings and search descriptions rather than mirroring English syntax.

- [ ] **Step 4: Mark completed parent/public namespaces and validate**

```bash
npm run i18n:mark-reviewed -- --locale ur --namespace parent --level machine_compared
npm run i18n:mark-reviewed -- --locale ur --namespace public --level machine_compared
```

Repeat for every non-English locale.

After the final record is present, change validation from rollout mode to complete enforcement:

```ts
for (const locale of SUPPORTED_LOCALES.filter((item) => item !== "en")) {
  for (const namespace of MESSAGE_NAMESPACES) {
    const review = reviewFor(locale, namespace, translationReviews);
    if (!review) errors.push(`${locale}/${namespace}: missing translation review metadata`);
  }
}
```

Run: `npm run validate:i18n`

Run: `npm run validate:seo`

Run: `npm run i18n:report`

Expected: all checks PASS; every non-English locale/namespace is current and `machine_compared`, with zero `native_approved` records.

- [ ] **Step 5: Run parent/public browser smoke tests and commit**

Run: `npm run test:e2e -- tests/e2e/routes-smoke.spec.ts tests/e2e/homepage.spec.ts --project=desktop-chromium --workers=1`

Expected: PASS.

```bash
git add src/i18n/locales/*/parent.json src/i18n/locales/*/public.json src/i18n/translation-review.json
git commit -m "fix: make parent and public translations natural"
```

### Task 5: Cross-Locale Visual QA and Final Verification

**Files:**
- Create: `tests/e2e/localization-quality.spec.ts`
- Modify: `docs/localization.md`
- Create: `docs/localization/reports/2026-08-19-machine-comparison.md`

**Interfaces:**
- Consumes: all compared locale catalogs and review metadata.
- Produces: cross-locale route/overflow regression coverage and a checked-in honest review report.

- [ ] **Step 1: Write a cross-locale route and layout test**

```ts
for (const locale of ["en", "ar", "ur", "ja", "de", "fr", "hi", "bn", "tr", "es", "id", "ko", "zh", "ru"]) {
  test(`${locale} renders critical journeys without raw keys or horizontal overflow`, async ({ page }) => {
    for (const route of ["/child/garden", "/parents/garden", "/parents/home", "/activities"]) {
      await page.goto(`/${locale}${route}`);
      await expect(page.locator("body")).not.toContainText(/child\.|parent\.|common\./);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow).toBeLessThanOrEqual(1);
    }
  });
}
```

Add explicit assertions that Arabic and Urdu use `dir="rtl"`, Chinese uses `lang="zh-Hans"`, and the garden memory persists when switching between English and a non-English locale.

- [ ] **Step 2: Run the new suite and repair only reproducible layout/key failures**

Run: `npm run test:e2e -- tests/e2e/localization-quality.spec.ts --project=desktop-chromium --workers=1`

Expected: PASS after any bounded copy wrapping fixes; do not shorten safety meaning merely to satisfy layout.

- [ ] **Step 3: Generate and check in the honest comparison report**

```bash
npm run i18n:report -- --markdown docs/localization/reports/2026-08-19-machine-comparison.md
```

The report states that every namespace was compared with the current English source by a machine-assisted pass, lists source hashes, and explicitly says native fluency is not certified.

- [ ] **Step 4: Run the entire repository verification**

Run: `npm run verify`

Run: `npm run test:e2e -- --project=desktop-chromium --workers=1`

Expected: formatting, lint, types, coverage, seed, Islamic content, i18n, SEO, production build, and browser tests all PASS.

- [ ] **Step 5: Audit the final diff and commit**

Run: `git diff --check`

Run: `git status --short`

Expected: no whitespace errors and only intended localization/progress changes.

```bash
git add tests/e2e/localization-quality.spec.ts docs/localization.md docs/localization/reports/2026-08-19-machine-comparison.md
git commit -m "test: verify localization quality across locales"
```
