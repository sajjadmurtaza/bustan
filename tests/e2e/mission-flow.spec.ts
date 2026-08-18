import { expect, test } from "@playwright/test";
import { seedFamily } from "./helpers/seed";

test("plant demo can be completed by tapping tools", async ({ page }) => {
  await seedFamily(page, {
    mission: {
      childId: "child_1",
      activityId: "nature-grow-bean",
      status: "digital_demo",
    },
  });
  await page.goto("/child/mission/nature-grow-bean");
  await page.getByRole("button", { name: /add the bean/i }).click();
  await page.getByRole("button", { name: /add the soil/i }).click();
  await page.getByRole("button", { name: /add the water/i }).click();
  await page.getByRole("button", { name: /bring the sun/i }).click();
  await expect(
    page.getByRole("button", { name: /start real-world adventure/i }),
  ).toBeVisible();
});

test("seeded steps-only mission can leave the screen and reflect", async ({ page }) => {
  await seedFamily(page, {
    mission: {
      childId: "child_1",
      activityId: "think-footstep-measure",
      status: "digital_demo",
    },
  });
  await page.goto("/child/mission/think-footstep-measure");
  await page.getByRole("button", { name: /i have an idea/i }).click();
  await page.getByRole("button", { name: /start real-world adventure/i }).click();
  await expect(page).toHaveURL(/\/away/);
  await expect(
    page.getByRole("heading", { name: /screen mission is finished/i }),
  ).toBeVisible();
  await page.reload();
  await expect(
    page.getByRole("heading", { name: /screen mission is finished/i }),
  ).toBeVisible();
  await page.getByRole("link", { name: /i.?m back/i }).click();
  await expect(page).toHaveURL(/\/reflect/);
  await page.getByRole("button", { name: /loved it/i }).click();
  await page.getByRole("button", { name: /i did it/i }).click();
  await page.getByRole("button", { name: /grow my garden/i }).click();
  await expect(page).toHaveURL(/\/child\/garden/);
  await expect(page.getByRole("heading", { name: /small steps grow/i })).toBeVisible();
});

test("resume returns to the away screen after reload", async ({ page }) => {
  await seedFamily(page, {
    mission: {
      childId: "child_1",
      activityId: "think-footstep-measure",
      status: "away",
    },
  });
  await page.goto("/child");
  await page.getByRole("link", { name: /continue my adventure/i }).click();
  await expect(page).toHaveURL(/\/away/);
});
