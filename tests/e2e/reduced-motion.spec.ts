import { expect, test } from "@playwright/test";
import { seedFamily } from "./helpers/seed";

test("child world remains usable with reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await seedFamily(page, { reducedMotion: true, welcomed: true });
  await page.goto("/child");
  await expect(page.getByRole("button", { name: /today.?s adventure/i })).toBeVisible();
  await expect(page.getByRole("link", { name: /i.?m bored/i })).toBeVisible();
});
