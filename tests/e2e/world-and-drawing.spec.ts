import { expect, test } from "@playwright/test";
import { seedFamily } from "./helpers/seed";

test("tapping a world place opens that category", async ({ page }) => {
  await seedFamily(page);
  await page.goto("/child/world");
  await page.getByRole("button", { name: /creation garden/i }).click();
  await expect(page).toHaveURL(/\/child\/place\/nature/);
  await expect(page.getByRole("button").first()).toBeVisible();
});

test("reflection drawing tools are usable", async ({ page }) => {
  await seedFamily(page, {
    mission: {
      childId: "child_1",
      activityId: "think-footstep-measure",
      status: "ready_to_reflect",
    },
  });
  await page.goto("/child/mission/think-footstep-measure/reflect");
  const canvas = page.locator("canvas");
  await expect(canvas).toBeVisible();
  await page.getByRole("button", { name: /color #1f8a6e/i }).click();
  const box = await canvas.boundingBox();
  expect(box).toBeTruthy();
  if (!box) return;
  await page.mouse.move(box.x + 40, box.y + 40);
  await page.mouse.down();
  await page.mouse.move(box.x + 80, box.y + 70);
  await page.mouse.up();
  await page.getByRole("button", { name: "Undo" }).click();
  await page.getByRole("button", { name: "Clear" }).click();
});
