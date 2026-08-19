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

test("Parents math check is asked once", async ({ page }) => {
  await seedFamily(page);
  await page.goto(L("/child"));
  await page.getByRole("button", { name: "Parents" }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  const prompt = await dialog.getByText(/what is \d+ \+ \d+/i).innerText();
  const parts = prompt.match(/(\d+)\s*\+\s*(\d+)/);
  expect(parts).toBeTruthy();
  await page.getByLabel(/answer/i).fill(String(Number(parts![1]) + Number(parts![2])));
  await page.getByRole("button", { name: /continue/i }).click();
  await expect(page).toHaveURL(/\/parents\/home/);
  await expect(page.getByRole("dialog")).toHaveCount(0);
});

test("parent gate submits with Enter", async ({ page }) => {
  await seedFamily(page);
  await page.goto(L("/child"));
  await page.getByRole("button", { name: "Parents" }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  const prompt = await dialog.getByText(/what is \d+ \+ \d+/i).innerText();
  const parts = prompt.match(/(\d+)\s*\+\s*(\d+)/);
  expect(parts).toBeTruthy();
  await page.getByLabel(/answer/i).fill(String(Number(parts![1]) + Number(parts![2])));
  await page.getByLabel(/answer/i).press("Enter");
  await expect(page).toHaveURL(/\/parents\/home/);
  await expect(page.getByRole("dialog")).toHaveCount(0);
});

test("language switcher changes the current route locale", async ({ page }) => {
  await seedFamily(page);
  await page.goto(L("/parents/settings"));
  await page
    .getByRole("banner")
    .getByLabel(/language/i)
    .selectOption("de");
  await expect(page).toHaveURL(/\/de\/parents\/settings/);
  await expect(page.getByRole("heading", { name: /einstellungen/i })).toBeVisible();
});
