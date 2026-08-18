import { expect, test } from "@playwright/test";

test("homepage explains the product and offers a parent path", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /grow curious/i })).toBeVisible();
  await expect(page.getByRole("link", { name: /for parents/i }).first()).toBeVisible();
});
