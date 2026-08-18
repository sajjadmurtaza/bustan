import { expect, test } from "@playwright/test";
import { STORAGE_KEY, seedFamily } from "./helpers/seed";

test("settings persist after reload", async ({ page }) => {
  await seedFamily(page);
  await page.goto("/parents/settings");
  await page.getByLabel("Reduce animation").check();
  await page.getByLabel("Allow gentle sounds").uncheck();
  await page.reload();
  await expect(page.getByLabel("Reduce animation")).toBeChecked();
  await expect(page.getByLabel("Allow gentle sounds")).not.toBeChecked();
});

test("malformed localStorage does not crash the homepage", async ({ page }) => {
  await page.addInitScript((key) => {
    window.localStorage.setItem(key, "{not-json");
  }, STORAGE_KEY);
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /grow curious/i })).toBeVisible();
  expect(errors).toEqual([]);
});

test("switching children keeps completions separate", async ({ page }) => {
  await seedFamily(page, {
    children: [
      { id: "child_1", nickname: "Lina", interests: ["think"] },
      { id: "child_2", nickname: "Yusuf", interests: ["build"] },
    ],
    completions: [
      { id: "done_1", childId: "child_1", activityId: "think-count-spoons" },
      { id: "done_2", childId: "child_1", activityId: "think-memory-tray" },
      { id: "done_3", childId: "child_1", activityId: "think-pattern-blocks" },
    ],
  });
  await page.goto("/child/garden");
  await expect(page.getByText(/growing level 1/i).first()).toBeVisible();
  await page.goto("/parents/home");
  await page.getByLabel("Active child").selectOption({ label: "Yusuf" });
  await page.goto("/child/garden");
  await expect(page.getByText(/growing level 0/i).first()).toBeVisible();
});
