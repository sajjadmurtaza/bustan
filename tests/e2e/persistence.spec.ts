import { expect, test } from "@playwright/test";
import { L } from "./helpers/i18n";
import { familyStore, seedFamily, STORAGE_KEY } from "./helpers/seed";

test("settings persist after reload", async ({ page }) => {
  await seedFamily(page);
  await page.goto(L("/parents/settings"));
  await page.getByRole("switch", { name: "Reduce animation" }).click();
  const sound = page.getByRole("switch", { name: "Sound effects" });
  if ((await sound.getAttribute("aria-checked")) === "true") {
    await sound.click();
  }
  await page.reload();
  await expect(page.getByRole("switch", { name: "Reduce animation" })).toHaveAttribute(
    "aria-checked",
    "true",
  );
  await expect(page.getByRole("switch", { name: "Sound effects" })).toHaveAttribute(
    "aria-checked",
    "false",
  );
});

test("a saved parent stays signed in after reload", async ({ page }) => {
  await seedFamily(page);
  await page.goto(L("/parents"));
  await expect(page.getByRole("heading", { name: /lina's week/i })).toBeVisible();
  await page.reload();
  await expect(page.getByRole("heading", { name: /lina's week/i })).toBeVisible();
  await expect(page.getByRole("button", { name: /create account/i })).toHaveCount(0);
});

test("a parent record in localStorage is enough even if the session id was cleared", async ({
  page,
}) => {
  await page.addInitScript(
    ([key, value]) => {
      const store = JSON.parse(value) as { auth: { sessionParentId: string | null } };
      store.auth.sessionParentId = null;
      window.localStorage.setItem(key, JSON.stringify(store));
    },
    [STORAGE_KEY, JSON.stringify(familyStore())] as const,
  );
  await page.goto(L("/parents"));
  await expect(page.getByRole("heading", { name: /lina's week/i })).toBeVisible();
});

test("malformed localStorage does not crash the homepage", async ({ page }) => {
  await page.addInitScript((key) => {
    window.localStorage.setItem(key, "{not-json");
  }, STORAGE_KEY);
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto(L("/"));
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
  await page.goto(L("/child/garden"));
  await expect(page.getByText(/look! it grew/i).first()).toBeVisible();
  await page.goto(L("/parents/home"));
  await page.getByLabel("Active child").selectOption({ label: "Yusuf · Age 7" });
  await page.goto(L("/child/garden"));
  await expect(page.getByText(/nothing grew yet/i).first()).toBeVisible();
});
