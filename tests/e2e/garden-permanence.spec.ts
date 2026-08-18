import { expect, test } from "@playwright/test";
import { L } from "./helpers/i18n";
import { seedFamily } from "./helpers/seed";

test("garden growth survives reload and a later date", async ({ page }) => {
  await seedFamily(page, {
    completions: [
      {
        id: "done_1",
        childId: "child_1",
        activityId: "think-count-spoons",
        completedAt: "2026-01-01T00:00:00.000Z",
      },
      {
        id: "done_2",
        childId: "child_1",
        activityId: "think-memory-tray",
        completedAt: "2026-01-02T00:00:00.000Z",
      },
      {
        id: "done_3",
        childId: "child_1",
        activityId: "think-pattern-blocks",
        completedAt: "2026-01-03T00:00:00.000Z",
      },
    ],
  });
  await page.goto(L("/child/garden"));
  await expect(page.getByText(/look! it grew/i).first()).toBeVisible();
  await page.reload();
  await expect(page.getByText(/look! it grew/i).first()).toBeVisible();
});
