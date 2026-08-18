import { expect, test } from "@playwright/test";
import { L } from "./helpers/i18n";
import { seedFamily } from "./helpers/seed";

test("parents see review status on a real seeded Islamic activity", async ({ page }) => {
  await seedFamily(page);
  await page.goto(L("/parents/activities/nature-grow-bean"));
  await expect(
    page.getByRole("heading", { name: /grow your first bean/i }),
  ).toBeVisible();
  await expect(page.getByText(/review status: approved/i)).toBeVisible();
  await expect(page.getByText(/count the favors of allah/i)).toBeVisible();
});

test("child mission does not show draft Islamic copy", async ({ page }) => {
  await seedFamily(page, {
    mission: {
      childId: "child_1",
      activityId: "nature-shadow-sundial",
      status: "digital_demo",
    },
  });
  await page.goto(L("/child/mission/nature-shadow-sundial"));
  await expect(page.getByText(/draft/i)).toHaveCount(0);
  await expect(page.getByText(/under_review/i)).toHaveCount(0);
});
