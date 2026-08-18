import { expect, test } from "@playwright/test";
import { L } from "./helpers/i18n";
import { seedFamily } from "./helpers/seed";

test("child world remains usable with reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await seedFamily(page, { reducedMotion: true, welcomed: true });
  await page.goto(L("/child"));
  await expect(page.getByRole("button", { name: /^yes!$/i })).toBeVisible();
  await expect(page.getByRole("link", { name: /i.?m bored/i })).toBeVisible();
});
