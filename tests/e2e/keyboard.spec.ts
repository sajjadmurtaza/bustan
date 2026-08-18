import { expect, test } from "@playwright/test";
import { L } from "./helpers/i18n";
import { seedFamily } from "./helpers/seed";

test("parent home is reachable by keyboard through the header", async ({ page }) => {
  await seedFamily(page);
  await page.goto(L("/parents/home"));
  await page.getByRole("link", { name: "Bustan", exact: true }).focus();
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Home" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/parents\/home/);
});

test("parent gate can be cancelled with Escape", async ({ page }) => {
  await seedFamily(page);
  await page.goto(L("/child"));
  await page.getByRole("button", { name: "Parents" }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
});
