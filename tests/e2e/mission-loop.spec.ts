import { expect, test } from "@playwright/test";
import { CHILD_ARRIVAL_MS, L } from "./helpers/i18n";
import { seedFamily } from "./helpers/seed";

test("mission path marks the picture as now", async ({ page }) => {
  await seedFamily(page, {
    children: [{ id: "child_1", nickname: "Lina", age: 7 }],
    mission: {
      childId: "child_1",
      activityId: "think-memory-tray",
      status: "digital_demo",
    },
  });
  await page.goto(L("/child/mission/think-memory-tray"));
  await expect(page.getByTestId("mission-loop-path")).toBeVisible();
  await expect(page.getByLabel("Picture, Now")).toBeVisible();
  await expect(page.getByLabel("For real, Next")).toBeVisible();
  await expect(page.getByLabel("Come back, Next")).toBeVisible();
  await expect(page.getByLabel("Garden, Next")).toBeVisible();
});

test("mission path beads sit on one even track", async ({ page }) => {
  await seedFamily(page, {
    children: [{ id: "child_1", nickname: "Lina", age: 7 }],
    mission: {
      childId: "child_1",
      activityId: "think-memory-tray",
      status: "ready_to_reflect",
    },
  });
  await page.goto(L("/child/mission/think-memory-tray/reflect"));
  const labels = ["Picture, Done", "For real, Done", "Come back, Now", "Garden, Next"];
  const centers: number[] = [];
  for (const name of labels) {
    const box = await page.getByLabel(name).boundingBox();
    expect(box, name).toBeTruthy();
    centers.push(box!.x + box!.width / 2);
  }
  const gaps = [1, 2, 3].map((index) => centers[index]! - centers[index - 1]!);
  const average = gaps.reduce((sum, gap) => sum + gap, 0) / gaps.length;
  for (const gap of gaps) {
    expect(Math.abs(gap - average)).toBeLessThan(12);
  }
});

test("mission path marks for real as now while away", async ({ page }) => {
  await seedFamily(page, {
    children: [{ id: "child_1", nickname: "Lina", age: 7 }],
    mission: {
      childId: "child_1",
      activityId: "think-memory-tray",
      status: "away",
    },
  });
  await page.goto(L("/child/mission/think-memory-tray/away"));
  await expect(page.getByLabel("Picture, Done")).toBeVisible();
  await expect(page.getByLabel("For real, Now")).toBeVisible();
  await expect(page.getByLabel("Come back, Next")).toBeVisible();
});

test("mission path marks come back as now on reflect", async ({ page }) => {
  await seedFamily(page, {
    children: [{ id: "child_1", nickname: "Lina", age: 7 }],
    mission: {
      childId: "child_1",
      activityId: "think-memory-tray",
      status: "ready_to_reflect",
    },
  });
  await page.goto(L("/child/mission/think-memory-tray/reflect"));
  await expect(page.getByLabel("Picture, Done")).toBeVisible();
  await expect(page.getByLabel("For real, Done")).toBeVisible();
  await expect(page.getByLabel("Come back, Now")).toBeVisible();
  await expect(page.getByLabel("Garden, Next")).toBeVisible();
  await expect(page.getByRole("button", { name: /i.?m done/i })).toBeVisible();
});

test("little explorer path shows Now without the later words", async ({ page }) => {
  await seedFamily(page, {
    children: [{ id: "child_1", nickname: "Lina", age: 4 }],
    mission: {
      childId: "child_1",
      activityId: "think-memory-tray",
      status: "digital_demo",
    },
  });
  await page.goto(L("/child/mission/think-memory-tray"));
  await expect(page.getByLabel("Picture, Now")).toBeVisible();
  await expect(
    page.getByTestId("mission-loop-path").locator("span", { hasText: "For real" }),
  ).toHaveCount(0);
});

test("I'm done leaves reflect and does not replay the drawing form", async ({ page }) => {
  await seedFamily(page, {
    mission: {
      childId: "child_1",
      activityId: "think-memory-tray",
      status: "ready_to_reflect",
    },
  });
  await page.goto(L("/child/mission/think-memory-tray/reflect"));
  await page.waitForTimeout(CHILD_ARRIVAL_MS);
  await page.getByRole("button", { name: /loved it/i }).click();
  await page.getByRole("button", { name: /i.?m done/i }).click();
  await expect(page).toHaveURL(/\/garden/);
  await expect(page.getByRole("button", { name: /i.?m done/i })).toHaveCount(0);
  await expect(page.getByText(/draw it for the garden/i)).toHaveCount(0);
  await expect(page.getByRole("button", { name: /see your garden/i })).toBeVisible();
  await page.waitForTimeout(CHILD_ARRIVAL_MS);
  await page.getByRole("button", { name: /see your garden/i }).click();
  await expect(page).toHaveURL(/\/garden/);
  await page.goBack();
  await expect(page).not.toHaveURL(/\/reflect/);
  await expect(page).not.toHaveURL(/\/away/);
  await expect(page.getByText(/draw it for the garden/i)).toHaveCount(0);
});

test("opening reflect after the mission is finished goes home", async ({ page }) => {
  await seedFamily(page, {
    mission: {
      childId: "child_1",
      activityId: "think-memory-tray",
      status: "completed",
    },
    completions: [
      { id: "done_1", childId: "child_1", activityId: "think-memory-tray" },
    ],
  });
  await page.goto(L("/child/mission/think-memory-tray/reflect"));
  await expect(page).toHaveURL(/\/child$/);
  await expect(page.getByText(/draw it for the garden/i)).toHaveCount(0);
  await expect(page.getByRole("button", { name: /keep going/i })).toHaveCount(0);
});

test("opening the picture after the mission is finished goes home", async ({ page }) => {
  await seedFamily(page, {
    welcomed: true,
    mission: {
      childId: "child_1",
      activityId: "think-memory-tray",
      status: "completed",
    },
    completions: [
      { id: "done_1", childId: "child_1", activityId: "think-memory-tray" },
    ],
  });
  await page.goto(L("/child/mission/think-memory-tray"));
  await expect(page).toHaveURL(/\/child$/);
  await expect(page.getByRole("button", { name: /now you try/i })).toHaveCount(0);
  await expect(page.getByRole("link", { name: /keep going/i })).toHaveCount(0);
});

test("opening away after the mission is finished goes home", async ({ page }) => {
  await seedFamily(page, {
    welcomed: true,
    mission: {
      childId: "child_1",
      activityId: "think-memory-tray",
      status: "completed",
    },
    completions: [
      { id: "done_1", childId: "child_1", activityId: "think-memory-tray" },
    ],
  });
  await page.goto(L("/child/mission/think-memory-tray/away"));
  await expect(page).toHaveURL(/\/child$/);
  await expect(page.getByRole("button", { name: /i.?m back/i })).toHaveCount(0);
  await expect(page.getByRole("button", { name: /go do it/i })).toHaveCount(0);
});

test("home after a finished mission offers the next one, not Keep Going", async ({
  page,
}) => {
  await seedFamily(page, {
    welcomed: true,
    mission: {
      childId: "child_1",
      activityId: "think-memory-tray",
      status: "completed",
    },
    completions: [
      { id: "done_1", childId: "child_1", activityId: "think-memory-tray" },
    ],
  });
  await page.goto(L("/child"));
  await expect(page.getByRole("button", { name: /^yes!$/i })).toBeVisible();
  await expect(page.getByRole("link", { name: /keep going/i })).toHaveCount(0);
  await expect(page.getByText(/look! it grew/i)).toHaveCount(0);
  await expect(page.getByText(/draw it for the garden/i)).toHaveCount(0);
});

test("garden overlay after I'm done is shown once then stays a garden", async ({
  page,
}) => {
  await seedFamily(page, {
    welcomed: true,
    mission: {
      childId: "child_1",
      activityId: "think-memory-tray",
      status: "completed",
    },
    completions: [
      { id: "done_1", childId: "child_1", activityId: "think-memory-tray" },
    ],
    justGrew: {
      activityId: "think-memory-tray",
      category: "think",
      completionId: "done_1",
    },
  });
  await page.goto(L("/child/garden"));
  await expect(page.getByRole("button", { name: /see your garden/i })).toBeVisible();
  await expect(page.getByText(/draw it for the garden/i)).toHaveCount(0);
  await page.waitForTimeout(CHILD_ARRIVAL_MS);
  await page.getByRole("button", { name: /see your garden/i }).click();
  await expect(page.getByRole("button", { name: /see your garden/i })).toHaveCount(0);
  await page.goto(L("/child/garden"));
  await expect(page.getByRole("button", { name: /see your garden/i })).toHaveCount(0);
  await expect(page.getByText(/look! it grew/i)).toHaveCount(0);
});

test("back after I'm done does not reopen away or the drawing form", async ({
  page,
}) => {
  await seedFamily(page, {
    mission: {
      childId: "child_1",
      activityId: "think-memory-tray",
      status: "ready_to_reflect",
    },
  });
  await page.goto(L("/child/mission/think-memory-tray"));
  await expect(page).toHaveURL(/\/reflect/);
  await page.waitForTimeout(CHILD_ARRIVAL_MS);
  await page.getByRole("button", { name: /loved it/i }).click();
  await page.getByRole("button", { name: /i.?m done/i }).click();
  await expect(page).toHaveURL(/\/garden/);
  await page.waitForTimeout(CHILD_ARRIVAL_MS);
  await page.getByRole("button", { name: /see your garden/i }).click();
  await page.goBack();
  await expect(page).not.toHaveURL(/\/reflect/);
  await expect(page).not.toHaveURL(/\/away/);
  await expect(page.getByText(/draw it for the garden/i)).toHaveCount(0);
  await expect(page.getByRole("button", { name: /i.?m done/i })).toHaveCount(0);
  await expect(page.getByRole("button", { name: /i.?m back/i })).toHaveCount(0);
});
