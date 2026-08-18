import { expect, test } from "@playwright/test";
import { L } from "./helpers/i18n";
import { seedFamily } from "./helpers/seed";

test("a completed bean and drawing appear in the world", async ({ page }) => {
  await seedFamily(page, {
    completions: [
      {
        id: "done_bean",
        childId: "child_1",
        activityId: "nature-grow-bean",
      },
      {
        id: "done_art",
        childId: "child_1",
        activityId: "create-thankful-drawing",
        drawingDataUrl:
          "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==",
      },
    ],
  });
  await page.goto(L("/child"));
  await expect(
    page.getByRole("button", { name: /creation garden, your bean plant/i }),
  ).toBeVisible();
  await expect(page.getByRole("img", { name: /your drawing, framed/i })).toBeVisible();
});

test("world objects react locally without leaving the page", async ({ page }) => {
  await seedFamily(page);
  await page.goto(L("/child"));
  await page.getByRole("button", { name: /^a flower$/i }).click();
  await page.getByRole("button", { name: /little bird friend/i }).click();
  await expect(page).toHaveURL(/\/en\/child$/);
  await expect(page.getByText(/level 0/i)).toHaveCount(0);
});

test("tapping a world place opens that category", async ({ page }) => {
  await seedFamily(page);
  await page.goto(L("/child/world"));
  await page.getByRole("button", { name: /creation garden/i }).click();
  await page.getByRole("button", { name: /^go in$/i }).click();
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
  await page.goto(L("/child/mission/think-footstep-measure/reflect"));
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
  await page.getByRole("button", { name: /erase/i }).click();
  await page.getByRole("button", { name: /^undo$/i }).click();
  await page.getByRole("button", { name: /^clear$/i }).click();
  await expect(page.getByText(/draw here/i)).toBeVisible();
});
