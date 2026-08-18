import { expect, test } from "@playwright/test";
import { L } from "./helpers/i18n";

test("public grow-a-bean page has parent copy and no child game", async ({ page }) => {
  await page.goto(L("/activities/grow-a-bean"));
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(
    page.getByRole("heading", { name: /why children enjoy it/i }),
  ).toBeVisible();
  await expect(page.getByRole("link", { name: /try this in bustan/i })).toBeVisible();
  await expect(page.getByTestId("play-prompt")).toHaveCount(0);
  await expect(page.getByRole("button", { name: /add the soil/i })).toHaveCount(0);
});

test("private child route stays out of the public catalog heading", async ({ page }) => {
  await page.goto(L("/child"));
  await expect(
    page.getByRole("heading", { name: /grow a bean activity for kids/i }),
  ).toHaveCount(0);
});
