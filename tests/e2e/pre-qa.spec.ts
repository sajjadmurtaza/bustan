import { expect, test } from "@playwright/test";
import { L } from "./helpers/i18n";
import { noHorizontalOverflow, seedFamily, STORAGE_KEY } from "./helpers/seed";
import {
  QA_PROFILES,
  STRESS_NICKNAME,
  stressProfile,
} from "../../src/shared/testing/qa-profiles";

test("invalid activity and category recover without a blank screen", async ({ page }) => {
  await seedFamily(page);
  await page.goto(L("/parents/activities/activity-build-bridge-001"));
  await expect(page.getByRole("heading", { name: /flew the wrong way/i })).toBeVisible();
  await expect(page.getByRole("link", { name: /activity library/i })).toBeVisible();

  await page.goto(L("/child/mission/activity-grow-bean-001"));
  await expect(page.getByText(/not in the garden/i)).toBeVisible();
  await expect(page.getByRole("link", { name: /go home/i })).toBeVisible();

  await page.goto(L("/child/place/not-a-place"));
  await expect(page.getByText(/not part of this garden/i)).toBeVisible();
});

test("/child/away recovers to the active away mission", async ({ page }) => {
  await seedFamily(page, {
    mission: {
      childId: "child_1",
      activityId: "nature-grow-bean",
      status: "away",
    },
  });
  await page.goto(L("/child/away"));
  await expect(page).toHaveURL(/\/child\/mission\/nature-grow-bean\/away/);
  await expect(page.getByText(/now you try/i)).toBeVisible();
});

test("direct parent library and missing family stay usable", async ({ page }) => {
  await page.goto(L("/parents/home"));
  await expect(page.locator("body")).not.toBeEmpty();
  await page.goto(L("/child/mission/nature-grow-bean/reflect"));
  await expect(page.getByRole("heading", { name: /flew the wrong way/i })).toBeVisible();
});

test("long nickname and mixed Arabic do not overflow at 320", async ({ page }) => {
  await page.addInitScript(
    ([key, value]) => {
      if (window.sessionStorage.getItem("bustan-e2e-seeded") === "1") return;
      window.localStorage.setItem(key, value);
      window.sessionStorage.setItem("bustan-e2e-seeded", "1");
    },
    [STORAGE_KEY, JSON.stringify(stressProfile())] as const,
  );
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto(L("/child"));
  await expect(page.getByText(STRESS_NICKNAME).first()).toBeVisible();
  expect(await noHorizontalOverflow(page)).toBe(true);
});

test("profile E fixture opens the bean mission", async ({ page }) => {
  await page.addInitScript(
    ([key, value]) => {
      if (window.sessionStorage.getItem("bustan-e2e-seeded") === "1") return;
      window.localStorage.setItem(key, value);
      window.sessionStorage.setItem("bustan-e2e-seeded", "1");
    },
    [STORAGE_KEY, JSON.stringify(QA_PROFILES.E)] as const,
  );
  await page.goto(L("/child/mission/nature-grow-bean"));
  await expect(page.getByText(/what does it need/i)).toBeVisible();
  await expect(page.getByRole("button", { name: /^water$/i })).toBeVisible();
});
