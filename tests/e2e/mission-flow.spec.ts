import { expect, test } from "@playwright/test";
import { L, localePath } from "./helpers/i18n";
import { seedFamily } from "./helpers/seed";

test("plant demo can be completed by tapping tools", async ({ page }) => {
  await seedFamily(page, {
    mission: {
      childId: "child_1",
      activityId: "nature-grow-bean",
      status: "digital_demo",
    },
  });
  await page.goto(L("/child/mission/nature-grow-bean"));
  await page.getByRole("button", { name: /^water$/i }).click();
  await page.getByRole("button", { name: /add the bean/i }).click();
  await page.getByRole("button", { name: /add the soil/i }).click();
  await page.getByRole("button", { name: /add the water/i }).click();
  await page.getByRole("button", { name: /bring the sun/i }).click();
  await expect(page.getByRole("button", { name: /now you try/i })).toBeVisible();
});

test("size order demo snaps objects into visual slots", async ({ page }) => {
  await seedFamily(page, {
    mission: {
      childId: "child_1",
      activityId: "think-count-spoons",
      status: "digital_demo",
    },
  });
  await page.goto(L("/child/mission/think-count-spoons"));
  await page.getByRole("button", { name: /big tree/i }).click();
  await page.getByRole("button", { name: /biggest place/i }).click();
  await expect(page.getByText(/you found the biggest/i)).toBeVisible();
  await page.getByRole("button", { name: /medium bush/i }).click();
  await page.getByRole("button", { name: /middle place/i }).click();
  await page.getByRole("button", { name: /little sprout/i }).click();
  await page.getByRole("button", { name: /smallest place/i }).click();
  await expect(page.getByText(/you did it/i)).toBeVisible();
  await expect(page.getByRole("button", { name: /now you try/i })).toBeVisible({
    timeout: 4000,
  });
  const startReal = page.getByRole("button", { name: /now you try/i });
  await startReal.click();
  await startReal.click({ force: true }).catch(() => undefined);
  await expect(page).toHaveURL(/\/away/);
  await expect.poll(() => missionStatus(page)).toBe("away");
  await expect(page.getByText(/misk lost the trail/i)).toHaveCount(0);
  await expect(page.getByText(/invalidmission/i)).toHaveCount(0);
});

async function missionStatus(page: import("@playwright/test").Page) {
  return page.evaluate(() => {
    const raw = window.localStorage.getItem("bustan.local.v1");
    if (!raw) return null;
    const parsed = JSON.parse(raw) as {
      progress?: { missions?: Record<string, { missionStatus?: string }> };
    };
    return parsed.progress?.missions?.child_1?.missionStatus ?? null;
  });
}

test("seeded steps-only mission can leave the screen and reflect", async ({ page }) => {
  await seedFamily(page, {
    mission: {
      childId: "child_1",
      activityId: "think-footstep-measure",
      status: "digital_demo",
    },
  });
  await page.goto(L("/child/mission/think-footstep-measure"));
  await page.getByRole("button", { name: /let'?s go/i }).click();
  const startReal = page.getByRole("button", { name: /now you try/i });
  await startReal.click();
  await expect(page.getByRole("button", { name: /go do it/i })).toBeVisible();
  await expect(page).toHaveURL(/\/away/);
  await expect.poll(() => missionStatus(page)).toBe("away");
  await expect(page.getByRole("heading", { name: /now you try/i })).toBeVisible();
  await page.reload();
  await expect(page.getByRole("heading", { name: /now you try/i })).toBeVisible();
  await page.getByRole("button", { name: /go do it/i }).click();
  await page.getByRole("button", { name: /i.?m back/i }).click({ timeout: 8000 });
  await expect(page).toHaveURL(/\/reflect/);
  await page.getByRole("button", { name: /loved it/i }).click();
  await page.getByRole("button", { name: /look! it grew/i }).click();
  await expect(page.getByText(/look! it grew/i)).toBeVisible();
  await page.getByRole("button", { name: /see the world/i }).click();
  await expect(page).toHaveURL(/\/en\/child$/);
});

test("child mode never shows QA tools", async ({ page }) => {
  await seedFamily(page, {
    mission: {
      childId: "child_1",
      activityId: "think-count-spoons",
      status: "digital_demo",
    },
  });
  await page.goto(L("/child"));
  await expect(page.getByRole("button", { name: /qa tools/i })).toHaveCount(0);
  await page.goto(L("/child/mission/think-count-spoons"));
  await expect(page.getByRole("button", { name: /qa tools/i })).toHaveCount(0);
});

test("bean golden path reaches the world with a lasting plant", async ({ page }) => {
  await seedFamily(page, {
    mission: {
      childId: "child_1",
      activityId: "nature-grow-bean",
      status: "digital_demo",
    },
  });
  await page.goto(L("/child/mission/nature-grow-bean"));
  await page.getByRole("button", { name: /^water$/i }).click();
  await page.getByRole("button", { name: /add the bean/i }).click();
  await page.getByRole("button", { name: /add the soil/i }).click();
  await page.getByRole("button", { name: /add the water/i }).click();
  await page.getByRole("button", { name: /bring the sun/i }).click();
  await expect(page.getByText(/you did it/i)).toBeVisible();
  const startReal = page.getByRole("button", { name: /now you try/i });
  await expect(startReal).toBeVisible({ timeout: 4000 });
  await startReal.click();
  await startReal.click({ force: true }).catch(() => undefined);
  await expect(page).toHaveURL(/\/away/);
  await expect.poll(() => missionStatus(page)).toBe("away");
  await expect(page.getByText(/invalidmission/i)).toHaveCount(0);
  await page.reload();
  await expect(page.getByRole("heading", { name: /now you try/i })).toBeVisible();
  await page.getByRole("button", { name: /go do it|go grow/i }).click();
  await page.getByRole("button", { name: /i.?m back/i }).click({ timeout: 8000 });
  await expect(page).toHaveURL(/\/reflect/);
  await page.getByRole("button", { name: /loved it/i }).click();
  await page.getByRole("button", { name: /look! it grew/i }).click();
  await page.getByRole("button", { name: /see the world/i }).click();
  await expect(page).toHaveURL(/\/en\/child$/);
  await expect(page.getByText(/level 0/i)).toHaveCount(0);
  await expect(
    page.getByRole("button", { name: /creation garden, your bean plant/i }),
  ).toBeVisible();
});

test("bridge demo celebrates then can leave the screen", async ({ page }) => {
  await seedFamily(page, {
    mission: {
      childId: "child_1",
      activityId: "build-cardboard-bridge",
      status: "digital_demo",
    },
  });
  await page.goto(L("/child/mission/build-cardboard-bridge"));
  await page.getByRole("button", { name: /left book/i }).click();
  await page.getByRole("button", { name: /right book/i }).click();
  await page.getByRole("button", { name: /wooden plank/i }).click();
  await page.getByRole("button", { name: /test with a coin/i }).click();
  await expect(page.getByText(/you did it/i)).toBeVisible();
  const startReal = page.getByRole("button", { name: /now you try/i });
  await expect(startReal).toBeVisible({ timeout: 4000 });
  await startReal.click();
  await expect(page).toHaveURL(/\/away/);
  await expect.poll(() => missionStatus(page)).toBe("away");
});

test("arabic size-order golden path stays fully Arabic", async ({ page }) => {
  await seedFamily(page, {
    mission: {
      childId: "child_1",
      activityId: "think-count-spoons",
      status: "digital_demo",
    },
  });
  await page.goto(localePath("ar", "/child/mission/think-count-spoons"));
  await page.getByRole("button", { name: "الشجرة الكبيرة" }).click();
  await page.getByRole("button", { name: "مكان الأكبر" }).click();
  await expect(page.getByText("وجدت الأكبر!")).toBeVisible();
  await page.getByRole("button", { name: "الشجيرة المتوسطة" }).click();
  await page.getByRole("button", { name: "مكان الأوسط" }).click();
  await page.getByRole("button", { name: "النبتة الصغيرة" }).click();
  await page.getByRole("button", { name: "مكان الأصغر" }).click();
  await expect(page.getByText("نجحت!")).toBeVisible();
  await expect(page.getByRole("button", { name: "الآن جرّب أنت!" })).toBeVisible({
    timeout: 4000,
  });
  await expect(page.getByText("Today's Adventure")).toHaveCount(0);
  await expect(page.getByText("Level 0")).toHaveCount(0);
  await expect(page.getByText("Find the Biggest")).toHaveCount(0);
  await page.getByRole("button", { name: "الآن جرّب أنت!" }).click();
  await expect(page).toHaveURL(/\/ar\/child\/mission\/think-count-spoons\/away/);
  await expect(page.getByText("جد الأكبر!")).toBeVisible();
});

test("resume returns to the away screen after reload", async ({ page }) => {
  await seedFamily(page, {
    mission: {
      childId: "child_1",
      activityId: "think-footstep-measure",
      status: "away",
    },
  });
  await page.goto(L("/child"));
  await page.getByRole("link", { name: /^yes!$/i }).click();
  await expect(page).toHaveURL(/\/away/);
});
