import { expect, test } from "@playwright/test";
import { hashSecret } from "../../src/lib/ids";
import { CHILD_ARRIVAL_MS, L, localePath } from "./helpers/i18n";
import { seedFamily } from "./helpers/seed";

async function playBeanDemo(
  page: import("@playwright/test").Page,
  options: { wrongWaterFirst?: boolean } = {},
) {
  await expect(page.getByTestId("play-prompt")).toHaveText(/tap the soil/i);
  await expect(page.getByText(/drop it here/i)).toHaveCount(0);
  await expect(page.getByText(/^tap!$/i)).toHaveCount(0);
  if (options.wrongWaterFirst) {
    await page.getByRole("button", { name: /add the water/i }).click();
    await expect(page.getByTestId("play-prompt")).toHaveText(/not yet\. tap the soil/i);
    await expect(
      page.getByRole("button", { name: /add the water/i }),
    ).not.toHaveAttribute("aria-grabbed", "true");
    await expect(page.getByTestId("play-prompt")).toHaveText(/tap the soil/i);
  }
  await page.getByRole("button", { name: /add the soil/i }).click();
  await expect(page.getByTestId("play-prompt")).toHaveText(/put it in the pot/i);
  await expect(page.getByTestId("play-progress")).toHaveText("1 / 3");
  await page.getByRole("button", { name: /put it in the pot/i }).click();
  await expect(page.getByTestId("play-prompt")).toHaveText(/soil is in/i);
  await expect(page.getByTestId("play-progress")).toHaveText("2 / 3");
  await expect(page.getByTestId("play-prompt")).toHaveText(/tap the bean/i);
  await page.getByRole("button", { name: /add the bean/i }).click();
  await page.getByRole("button", { name: /put it in the pot/i }).click();
  await expect(page.getByTestId("play-prompt")).toHaveText(/bean is in/i);
  await expect(page.getByTestId("play-progress")).toHaveText("3 / 3");
  await expect(page.getByTestId("play-prompt")).toHaveText(/tap the water/i);
  await page.getByRole("button", { name: /add the water/i }).click();
  await page.getByRole("button", { name: /put it in the pot/i }).click();
  await expect(page.getByTestId("play-prompt")).toHaveText(/water is in/i);
  await expect(page.getByText(/5 \/ 4|4 \/ 3/)).toHaveCount(0);
}

async function playSpoonsDemo(page: import("@playwright/test").Page) {
  await page.getByRole("button", { name: /big spoon/i }).click();
  await page.getByRole("button", { name: /biggest place/i }).click();
  await expect(page.getByText(/you found the biggest/i)).toBeVisible();
  await page.getByRole("button", { name: /medium spoon/i }).click();
  await page.getByRole("button", { name: /middle place/i }).click();
  await page.getByRole("button", { name: /little spoon/i }).click();
  await page.getByRole("button", { name: /smallest place/i }).click();
}

test("plant demo can be completed by tapping tools into the pot", async ({ page }) => {
  await seedFamily(page, {
    mission: {
      childId: "child_1",
      activityId: "nature-grow-bean",
      status: "digital_demo",
    },
  });
  await page.goto(L("/child/mission/nature-grow-bean"));
  await playBeanDemo(page, { wrongWaterFirst: true });
  await expect(page.getByRole("button", { name: /now you try/i })).toBeVisible();
});

const CHILD_CTA_VIEWPORTS = [
  { width: 390, height: 844 },
  { width: 768, height: 1024 },
  { width: 862, height: 877 },
] as const;

test("YES stays visible above the map", async ({ page }) => {
  await seedFamily(page, {
    welcomed: false,
    children: [
      { id: "child_1", nickname: "Lina", age: 6, interests: ["nature", "think"] },
    ],
  });
  for (const viewport of CHILD_CTA_VIEWPORTS) {
    await page.setViewportSize(viewport);
    await page.goto(L("/child"));
    const yes = page.getByRole("button", { name: /^yes!$/i });
    await expect(yes).toBeVisible();
    const box = await yes.boundingBox();
    expect(box).toBeTruthy();
    expect(box!.y + box!.height).toBeLessThan(viewport.height);
  }
});

test("I'm done stays visible under the drawing pad", async ({ page }) => {
  await seedFamily(page, {
    mission: {
      childId: "child_1",
      activityId: "nature-grow-bean",
      status: "ready_to_reflect",
    },
  });
  for (const viewport of CHILD_CTA_VIEWPORTS) {
    await page.setViewportSize(viewport);
    await page.goto(L("/child/mission/nature-grow-bean/reflect"));
    const grew = page.getByRole("button", { name: /i.?m done/i });
    const erase = page.getByRole("button", { name: /erase/i });
    await expect(grew).toBeVisible();
    const box = await grew.boundingBox();
    const tools = await erase.boundingBox();
    expect(box).toBeTruthy();
    expect(tools).toBeTruthy();
    expect(box!.y).toBeGreaterThanOrEqual(tools!.y + tools!.height - 8);
    expect(box!.y + box!.height).toBeLessThan(viewport.height);
  }
});

test("muted reduced-motion bean flow still has one next action", async ({ page }) => {
  await seedFamily(page, {
    reducedMotion: true,
    sound: false,
    mission: {
      childId: "child_1",
      activityId: "nature-grow-bean",
      status: "digital_demo",
    },
  });
  await page.goto(L("/child/mission/nature-grow-bean"));
  await playBeanDemo(page, { wrongWaterFirst: true });
  await expect(page.getByRole("button", { name: /now you try/i })).toBeVisible();
});

test("urdu plant demo uses boxed translated tools", async ({ page }) => {
  await seedFamily(page, {
    mission: {
      childId: "child_1",
      activityId: "nature-grow-bean",
      status: "digital_demo",
    },
  });
  await page.goto(localePath("ur", "/child/mission/nature-grow-bean"));
  await expect(page.getByText(/add the bean|grow a bean|what does it need/i)).toHaveCount(
    0,
  );
  await expect(page.getByRole("button", { name: "مٹی ڈالو" })).toBeVisible();
  await expect(page.getByText("مٹی دباؤ")).toBeVisible();
  await expect(page.getByText("یہاں رکھو!")).toHaveCount(0);
});

test("drawer sequence says what to tap after shoes", async ({ page }) => {
  await seedFamily(page, {
    mission: {
      childId: "child_1",
      activityId: "build-organize-drawer",
      status: "digital_demo",
    },
  });
  await page.goto(L("/child/mission/build-organize-drawer"));
  await page.getByRole("button", { name: /shoes/i }).click();
  await expect(page.getByText(/now tap the bag/i)).toBeVisible();
  await page.getByRole("button", { name: /bag/i }).click();
  await expect(page.getByText(/now tap the leave/i)).toBeVisible();
  await page.getByRole("button", { name: /leave/i }).click();
  await expect(page.getByText(/you found it/i)).toBeVisible();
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
  await playSpoonsDemo(page);
  await expect(page.getByRole("button", { name: /now you try/i })).toBeVisible({
    timeout: 4000,
  });
  const startReal = page.getByRole("button", { name: /now you try/i });
  await startReal.click();
  await expect(page.getByRole("heading", { name: /now you try/i })).toBeVisible();
  await expect.poll(() => page.url()).toMatch(/\/away/);
  await expect.poll(() => missionStatus(page)).toBe("away");
  await expect(page.getByText(/misk lost the trail/i)).toHaveCount(0);
  await expect(page.getByText(/invalidmission/i)).toHaveCount(0);
});

test("count the spoons golden path saves reflection and parent garden", async ({
  page,
}) => {
  await seedFamily(page, {
    pin: hashSecret("1234"),
    mission: {
      childId: "child_1",
      activityId: "think-count-spoons",
      status: "digital_demo",
    },
  });
  await page.goto(L("/child/mission/think-count-spoons"));
  await playSpoonsDemo(page);
  const startReal = page.getByRole("button", { name: /now you try/i });
  await expect(startReal).toBeVisible({ timeout: 4000 });
  await startReal.click();
  await expect(page.getByRole("heading", { name: /now you try/i })).toBeVisible();
  await expect.poll(() => page.url()).toMatch(/\/away/);
  await expect.poll(() => missionStatus(page)).toBe("away");
  await page.reload();
  await expect(page.getByRole("heading", { name: /now you try/i })).toBeVisible();
  await page.getByRole("button", { name: /go do it/i }).click();
  await page.getByRole("button", { name: /i.?m back/i }).click({ timeout: 8000 });
  await expect(page).toHaveURL(/\/reflect/);
  await page.waitForTimeout(CHILD_ARRIVAL_MS);
  await page.getByRole("button", { name: /loved it/i }).click();
  await page.getByRole("button", { name: /i.?m done/i }).click();
  await expect(page).toHaveURL(/\/garden/);
  await expect(page.getByRole("button", { name: /see your garden/i })).toBeVisible();
  await page.waitForTimeout(CHILD_ARRIVAL_MS);
  await page.getByRole("button", { name: /see your garden/i }).click();
  await expect(page).toHaveURL(/\/garden/);
  await expect(page.getByText(/invalidmission/i)).toHaveCount(0);
  await page.goto(L("/parents/garden"));
  await page.getByLabel(/parent pin/i).fill("1234");
  await page.getByRole("button", { name: /continue/i }).click();
  await expect(page).toHaveURL(/\/parents\/garden/);
  await expect(page.getByText(/just beginning/i)).toBeVisible();
  await page.reload();
  await expect(page.getByText(/just beginning/i)).toBeVisible();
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
  await page.getByRole("button", { name: /what do you notice/i }).click();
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
  await page.waitForTimeout(CHILD_ARRIVAL_MS);
  await page.getByRole("button", { name: /loved it/i }).click();
  await page.getByRole("button", { name: /i.?m done/i }).click();
  await expect(page).toHaveURL(/\/garden/);
  await expect(page.getByRole("button", { name: /see your garden/i })).toBeVisible();
  await page.waitForTimeout(CHILD_ARRIVAL_MS);
  await page.getByRole("button", { name: /see your garden/i }).click();
  await expect(page).toHaveURL(/\/garden/);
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
  await playBeanDemo(page);
  await expect(page.getByText(/look! it grew/i)).toBeVisible();
  const startReal = page.getByRole("button", { name: /now you try/i });
  await expect(startReal).toBeVisible({ timeout: 4000 });
  await startReal.click();
  await expect(page.getByRole("heading", { name: /now you try/i })).toBeVisible();
  await expect.poll(() => page.url()).toMatch(/\/away/);
  await expect.poll(() => missionStatus(page)).toBe("away");
  await expect(page.getByText(/invalidmission/i)).toHaveCount(0);
  await page.reload();
  await expect(page.getByRole("heading", { name: /now you try/i })).toBeVisible();
  await page.getByRole("button", { name: /go do it|go grow/i }).click();
  await page.getByRole("button", { name: /i.?m back/i }).click({ timeout: 8000 });
  await expect(page).toHaveURL(/\/reflect/);
  await page.waitForTimeout(CHILD_ARRIVAL_MS);
  await page.getByRole("button", { name: /loved it/i }).click();
  await page.getByRole("button", { name: /i.?m done/i }).click();
  await expect(page).toHaveURL(/\/garden/);
  await expect(page.getByRole("button", { name: /see your garden/i })).toBeVisible();
  await page.waitForTimeout(CHILD_ARRIVAL_MS);
  await page.getByRole("button", { name: /see your garden/i }).click();
  await expect(page.getByText(/level 0/i)).toHaveCount(0);
  await expect(
    page.getByRole("button", { name: /creation garden, your bean plant/i }),
  ).toBeVisible();
});

test("tower challenge Tap! places the next piece", async ({ page }) => {
  await seedFamily(page, {
    mission: {
      childId: "child_1",
      activityId: "build-tower-challenge",
      status: "digital_demo",
    },
  });
  await page.goto(L("/child/mission/build-tower-challenge"));
  await expect(page.getByTestId("tower-scene")).toBeVisible();
  await expect(page.getByRole("button", { name: /left book/i })).toHaveCount(0);
  await expect(page.getByRole("button", { name: /bottom block/i }).first()).toBeEnabled();
  await page.getByText(/^tap!$/i).click();
  await expect(page.getByRole("button", { name: /middle block/i }).first()).toBeEnabled();
});

test("toy car does not open the bridge books", async ({ page }) => {
  await seedFamily(page, {
    mission: {
      childId: "child_1",
      activityId: "build-toy-car",
      status: "digital_demo",
    },
  });
  await page.goto(L("/child/mission/build-toy-car"));
  await expect(page.getByTestId("car-scene")).toBeVisible();
  await expect(page.getByRole("button", { name: /left book/i })).toHaveCount(0);
  await expect(page.getByRole("button", { name: /car body/i }).first()).toBeVisible();
});

test("opening tower while another mission is live does not show the bridge", async ({
  page,
}) => {
  await seedFamily(page, {
    mission: {
      childId: "child_1",
      activityId: "think-count-spoons",
      status: "digital_demo",
    },
  });
  await page.goto(L("/child/mission/build-tower-challenge"));
  await expect(page).toHaveURL(/think-count-spoons/);
  await expect(page.getByText(/build a strong bridge/i)).toHaveCount(0);
  await expect(page.getByTestId("bridge-spot-left")).toHaveCount(0);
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
  await page
    .getByRole("button", { name: /left book/i })
    .first()
    .click();
  await page
    .getByRole("button", { name: /right book/i })
    .first()
    .click();
  await page
    .getByRole("button", { name: /wooden plank/i })
    .first()
    .click();
  await page.getByRole("button", { name: /test with a coin/i }).click();
  const party = page.getByTestId("mission-celebration");
  await expect(party).toBeVisible();
  await expect(page.getByText(/your bridge held/i)).toBeVisible();
  const box = await party.boundingBox();
  const viewport = page.viewportSize();
  expect(box).toBeTruthy();
  expect(viewport).toBeTruthy();
  expect(box!.width).toBeGreaterThanOrEqual(viewport!.width - 2);
  expect(box!.height).toBeGreaterThanOrEqual(viewport!.height - 2);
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
  await page.getByRole("button", { name: "الملعقة الكبيرة" }).click();
  await page.getByRole("button", { name: "مكان الأكبر" }).click();
  await expect(page.getByText("وجدت الأكبر!")).toBeVisible();
  await page.getByRole("button", { name: "الملعقة المتوسطة" }).click();
  await page.getByRole("button", { name: "مكان الأوسط" }).click();
  await page.getByRole("button", { name: "الملعقة الصغيرة" }).click();
  await page.getByRole("button", { name: "مكان الأصغر" }).click();
  await expect(page.getByRole("button", { name: "الآن جرّب أنت!" })).toBeVisible({
    timeout: 4000,
  });
  await expect(page.getByText("Today's Adventure")).toHaveCount(0);
  await expect(page.getByText("Level 0")).toHaveCount(0);
  await expect(page.getByText("Find the Biggest")).toHaveCount(0);
  await expect(page.getByText("Spoon Hunt")).toHaveCount(0);
  await page.getByRole("button", { name: "الآن جرّب أنت!" }).click();
  await expect(page).toHaveURL(/\/ar\/child\/mission\/think-count-spoons\/away/);
  await expect(page.getByText("هيا نجد الملاعق!")).toBeVisible();
});

test("urdu child home localizes the bean invite", async ({ page }) => {
  await seedFamily(page, {
    welcomed: true,
    children: [{ id: "child_1", nickname: "Noor", age: 5, interests: ["nature"] }],
  });
  await page.goto(localePath("ur", "/child"));
  await expect(page.getByText(/grow a bean/i)).toHaveCount(0);
  await expect(page.getByRole("heading", { name: "پھلی اگاؤ!" })).toBeVisible();
});

test("direct parent URL after Child Mode asks for PIN then returns", async ({ page }) => {
  await seedFamily(page, { pin: hashSecret("1234") });
  await page.goto(L("/child"));
  await page.goto(L("/parents/settings"));
  await expect(page.getByLabel(/parent pin/i)).toBeVisible();
  await page.getByLabel(/parent pin/i).fill("1234");
  await page.getByRole("button", { name: /continue/i }).click();
  await expect(page).toHaveURL(/\/parents\/settings/);
  await expect(page.getByRole("heading", { name: /settings/i })).toBeVisible();
});

test("language switch keeps the current parent route", async ({ page }) => {
  await seedFamily(page);
  await page.goto(L("/parents/settings"));
  await page
    .getByRole("banner")
    .getByLabel(/language/i)
    .selectOption("de");
  await expect(page).toHaveURL(/\/de\/parents\/settings/);
  await expect(page.getByRole("heading", { name: /einstellungen/i })).toBeVisible();
  await page.goto("/de/parents/activities");
  await expect(page.getByText("Count the Spoons")).toHaveCount(0);
  await expect(page.getByText("Spoon Hunt")).toHaveCount(0);
  await expect(page.getByRole("heading", { name: "Löffel-Suche" })).toBeVisible();
});

test("match pairs flips pictures not words", async ({ page }) => {
  await seedFamily(page, {
    mission: {
      childId: "child_1",
      activityId: "think-memory-tray",
      status: "digital_demo",
    },
  });
  await page.goto(L("/child/mission/think-memory-tray"));
  const backs = page.getByRole("button", { name: /^card$/i });
  await expect(backs).toHaveCount(4);
  await backs.first().click();
  await page
    .getByRole("button", { name: /^card$/i })
    .first()
    .click();
  await page
    .getByRole("button", { name: /^card$/i })
    .first()
    .click();
  await page
    .getByRole("button", { name: /^card$/i })
    .first()
    .click();
  await expect(page.getByRole("button", { name: /now you try/i })).toBeVisible({
    timeout: 4000,
  });
});

test("shadow shapes opens Now YOU try after the last pair", async ({ page }) => {
  await seedFamily(page, {
    mission: {
      childId: "child_1",
      activityId: "think-shadow-shapes",
      status: "digital_demo",
    },
  });
  await page.goto(L("/child/mission/think-shadow-shapes"));
  const objects = page.getByTestId("object-card");
  const shadows = page.getByTestId("shadow-card");
  await expect(objects).toHaveCount(2);
  await expect(shadows).toHaveCount(2);
  await objects.nth(0).click();
  await shadows.nth(1).click();
  await objects.nth(1).click();
  await shadows.nth(0).click();
  await expect(page.getByText(/you found them/i)).toBeVisible();
  await expect(page.getByRole("button", { name: /now you try/i })).toBeVisible({
    timeout: 2000,
  });
  await page.getByRole("button", { name: /now you try/i }).click();
  await expect(page.getByRole("heading", { name: /now you try/i })).toBeVisible();
  await expect.poll(() => page.url()).toMatch(/think-shadow-shapes\/away/);
});

test("stretch path walks pictured steps", async ({ page }) => {
  await seedFamily(page, {
    mission: {
      childId: "child_1",
      activityId: "move-obstacle",
      status: "digital_demo",
    },
  });
  await page.goto(L("/child/mission/move-obstacle"));
  await expect(page.getByText(/^tap!$/i).first()).toBeVisible();
  await expect(page.getByText(/start/i).first()).toBeVisible();
  await page.getByRole("button", { name: /stand tall/i }).click();
  await page.getByRole("button", { name: /reach up/i }).click();
  await page.getByRole("button", { name: /^step/i }).click();
  await page.getByRole("button", { name: /balance/i }).click();
  await page.getByRole("button", { name: /rest/i }).click();
  await expect(page.getByText(/you made it/i)).toBeVisible();
  const continueReal = page.getByRole("button", { name: /now you try/i });
  await expect(continueReal).toBeVisible({ timeout: 4000 });
  await expect(page.getByText(/you made it/i)).toHaveCount(0);
  await expect(page.getByTestId("mission-celebration")).toHaveCount(0);
});

test("cloud watch is one observation then the real-world CTA", async ({ page }) => {
  await seedFamily(page, {
    mission: {
      childId: "child_1",
      activityId: "nature-cloud-watch",
      status: "digital_demo",
    },
  });
  await page.goto(L("/child/mission/nature-cloud-watch"));
  await page.getByRole("button", { name: /fluffy cloud/i }).click();
  await expect(page.getByText(/now look outside|you found one/i)).toBeVisible();
  await expect(page.getByRole("button", { name: /now you try/i })).toBeVisible({
    timeout: 4000,
  });
  await expect(page.getByRole("button", { name: /let'?s go/i })).toHaveCount(0);
});

test("YES starts the mission on the first tap", async ({ page }) => {
  await seedFamily(page, {
    welcomed: true,
    children: [{ id: "child_1", nickname: "Lina", age: 6, interests: ["nature"] }],
  });
  await page.goto(L("/child"));
  const yes = page.getByRole("button", { name: /^yes!$/i });
  await expect(yes).toBeVisible();
  await yes.click();
  await expect(page).toHaveURL(/\/child\/mission\//);
  await expect(page.getByRole("button", { name: /keep going/i })).toHaveCount(0);
  await expect(page.getByRole("link", { name: /keep going/i })).toHaveCount(0);
});

test("double tap on Now YOU try does not skip Away instructions", async ({ page }) => {
  await seedFamily(page, {
    mission: {
      childId: "child_1",
      activityId: "think-footstep-measure",
      status: "digital_demo",
    },
  });
  await page.goto(L("/child/mission/think-footstep-measure"));
  await page.getByRole("button", { name: /what do you notice/i }).click();
  const startReal = page.getByRole("button", { name: /now you try/i });
  await expect(startReal).toBeVisible();
  const box = await startReal.boundingBox();
  expect(box).toBeTruthy();
  await startReal.click();
  await page.mouse.click(box!.x + box!.width / 2, box!.y + box!.height / 2);
  await expect(page).toHaveURL(/\/away/);
  await expect(page.getByRole("heading", { name: /now you try/i })).toBeVisible();
  await expect(page.getByRole("button", { name: /go do it/i })).toBeVisible();
});

test("I'm Back and See your garden work on the first tap", async ({ page }) => {
  await seedFamily(page, {
    mission: {
      childId: "child_1",
      activityId: "think-footstep-measure",
      status: "away",
    },
  });
  await page.goto(L("/child/mission/think-footstep-measure/away"));
  await page.getByRole("button", { name: /go do it/i }).click();
  await page.getByRole("button", { name: /i.?m back/i }).click({ timeout: 8000 });
  await expect(page).toHaveURL(/\/reflect/);
  await page.waitForTimeout(CHILD_ARRIVAL_MS);
  await page.getByRole("button", { name: /loved it/i }).click();
  await page.getByRole("button", { name: /i.?m done/i }).click();
  await page.getByRole("button", { name: /see your garden/i }).click();
  await expect(page).toHaveURL(/\/garden/);
  await page.goBack();
  await expect(page).not.toHaveURL(/\/reflect/);
});

test("I'm Back tap-through does not submit reflection", async ({ page }) => {
  await seedFamily(page, {
    mission: {
      childId: "child_1",
      activityId: "think-footstep-measure",
      status: "away",
    },
  });
  await page.goto(L("/child/mission/think-footstep-measure/away"));
  await page.getByRole("button", { name: /go do it/i }).click();
  const back = page.getByRole("button", { name: /i.?m back/i });
  await expect(back).toBeVisible({ timeout: 8000 });
  const box = await back.boundingBox();
  expect(box).toBeTruthy();
  await back.click();
  await page.mouse.click(box!.x + box!.width / 2, box!.y + box!.height / 2);
  await expect(page).toHaveURL(/\/reflect/);
  await expect(page.getByRole("button", { name: /i.?m done/i })).toBeVisible();
  await expect(page.getByRole("button", { name: /see your garden/i })).toHaveCount(0);
});

test("See your garden tap-through does not start the next mission", async ({ page }) => {
  await seedFamily(page, {
    mission: {
      childId: "child_1",
      activityId: "think-footstep-measure",
      status: "away",
    },
  });
  await page.goto(L("/child/mission/think-footstep-measure/away"));
  await page.getByRole("button", { name: /go do it/i }).click();
  await page.getByRole("button", { name: /i.?m back/i }).click({ timeout: 8000 });
  await expect(page).toHaveURL(/\/reflect/);
  await page.waitForTimeout(CHILD_ARRIVAL_MS);
  await page.getByRole("button", { name: /loved it/i }).click();
  await page.getByRole("button", { name: /i.?m done/i }).click();
  const see = page.getByRole("button", { name: /see your garden/i });
  await expect(see).toBeVisible();
  const box = await see.boundingBox();
  expect(box).toBeTruthy();
  await see.click();
  await page.mouse.click(box!.x + box!.width / 2, box!.y + box!.height / 2);
  await expect(page).toHaveURL(/\/garden/);
  await expect(page.getByRole("button", { name: /^yes!$/i })).toHaveCount(0);
});

test("Jump & Crawl restores the current step after leave and reload", async ({
  page,
}) => {
  await seedFamily(page, {
    mission: {
      childId: "child_1",
      activityId: "move-obstacle",
      status: "digital_demo",
    },
  });
  await page.goto(L("/child/mission/move-obstacle"));
  await page.getByRole("button", { name: /stand tall/i }).click();
  await page.getByRole("button", { name: /reach up/i }).click();
  await expect(page.getByTestId("play-prompt")).toHaveText(/step/i);
  await page.getByRole("link", { name: /home/i }).click();
  await page.getByRole("button", { name: /^go home$/i }).click();
  await expect(page).toHaveURL(/\/en\/child$/);
  await page.getByRole("link", { name: /keep going/i }).click();
  await expect(page).toHaveURL(/\/child\/mission\/move-obstacle/);
  await expect(page.getByTestId("play-prompt")).toHaveText(/step/i);
  await page.reload();
  await expect(page.getByTestId("play-prompt")).toHaveText(/step/i);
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
  await page.getByRole("link", { name: /keep going|^yes!$/i }).click();
  await expect(page).toHaveURL(/\/away/);
});

test("refresh while doing the real activity does not return to preparation", async ({
  page,
}) => {
  await seedFamily(page, {
    mission: {
      childId: "child_1",
      activityId: "think-footstep-measure",
      status: "away",
    },
  });
  await page.goto(L("/child/mission/think-footstep-measure/away"));
  await page.getByRole("button", { name: /go do it/i }).click();
  await expect(page.getByText(/bustan will be here/i)).toBeVisible();
  await expect
    .poll(() =>
      page.evaluate(() => {
        const raw = window.localStorage.getItem("bustan.local.v1");
        if (!raw) return null;
        return JSON.parse(raw).progress?.missions?.child_1?.awayStartedAt ?? null;
      }),
    )
    .not.toBeNull();

  await page.reload();

  await expect(page.getByText(/bustan will be here/i)).toBeVisible();
  await expect(page.getByRole("button", { name: /go do it/i })).toHaveCount(0);
  await expect(page.getByRole("button", { name: /i.?m back/i })).toBeVisible({
    timeout: 8000,
  });
});

test("reflection feeling and drawing survive reload", async ({ page }) => {
  await seedFamily(page, {
    mission: {
      childId: "child_1",
      activityId: "think-footstep-measure",
      status: "ready_to_reflect",
    },
  });
  await page.goto(L("/child/mission/think-footstep-measure/reflect"));
  await page.getByRole("button", { name: /^good$/i }).click();
  const canvas = page.locator("canvas");
  const box = await canvas.boundingBox();
  expect(box).toBeTruthy();
  await page.mouse.move(box!.x + 40, box!.y + 40);
  await page.mouse.down();
  await page.mouse.move(box!.x + 120, box!.y + 100, { steps: 5 });
  await page.mouse.up();
  await expect
    .poll(() =>
      page.evaluate(() => {
        const raw = window.localStorage.getItem("bustan.local.v1");
        if (!raw) return null;
        return JSON.parse(raw).progress?.reflectionDrafts?.child_1 ?? null;
      }),
    )
    .toMatchObject({ enjoyment: "okay" });

  await page.reload();

  await expect(page.getByRole("button", { name: /^good$/i })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await expect
    .poll(() =>
      canvas.evaluate((element) => {
        const drawing = element as HTMLCanvasElement;
        const context = drawing.getContext("2d");
        if (!context) return false;
        const pixels = context.getImageData(0, 0, drawing.width, drawing.height).data;
        return Array.from(pixels).some((value, index) => index % 4 === 3 && value > 0);
      }),
    )
    .toBe(true);

  await page.getByRole("button", { name: /^undo$/i }).click();
  await expect
    .poll(() =>
      canvas.evaluate((element) => {
        const drawing = element as HTMLCanvasElement;
        const context = drawing.getContext("2d");
        if (!context) return false;
        const pixels = context.getImageData(0, 0, drawing.width, drawing.height).data;
        return Array.from(pixels).some((value, index) => index % 4 === 3 && value > 0);
      }),
    )
    .toBe(true);
});

test("undo persists the drawing removal across reload", async ({ page }) => {
  await seedFamily(page, {
    mission: {
      childId: "child_1",
      activityId: "think-footstep-measure",
      status: "ready_to_reflect",
    },
  });
  await page.goto(L("/child/mission/think-footstep-measure/reflect"));
  const canvas = page.locator("canvas");
  const box = await canvas.boundingBox();
  expect(box).toBeTruthy();
  await page.mouse.move(box!.x + 40, box!.y + 40);
  await page.mouse.down();
  await page.mouse.move(box!.x + 120, box!.y + 100, { steps: 5 });
  await page.mouse.up();
  await page.getByRole("button", { name: /^undo$/i }).click();

  await expect
    .poll(() =>
      page.evaluate(() => {
        const raw = window.localStorage.getItem("bustan.local.v1");
        if (!raw) return "missing";
        return (
          JSON.parse(raw).progress?.reflectionDrafts?.child_1?.drawingDataUrl ?? "blank"
        );
      }),
    )
    .toBe("blank");
  await page.reload();
  await expect
    .poll(() =>
      canvas.evaluate((element) => {
        const drawing = element as HTMLCanvasElement;
        const context = drawing.getContext("2d");
        if (!context) return false;
        const pixels = context.getImageData(0, 0, drawing.width, drawing.height).data;
        return Array.from(pixels).some((value, index) => index % 4 === 3 && value > 0);
      }),
    )
    .toBe(false);
});

test("completed mission URL does not flash Now YOU try", async ({ page }) => {
  await seedFamily(page, {
    welcomed: true,
    mission: {
      childId: "child_1",
      activityId: "nature-grow-bean",
      status: "completed",
    },
    completions: [
      { id: "done_bean", childId: "child_1", activityId: "nature-grow-bean" },
    ],
  });
  await page.goto(L("/child/mission/nature-grow-bean"));
  await expect(page.getByRole("button", { name: /now you try/i })).toHaveCount(0);
  await expect(page.getByText(/you did it/i)).toHaveCount(0);
  await expect(page).toHaveURL(/\/en\/child$/);
});

test("wrong mission URL does not flash the other demo", async ({ page }) => {
  await seedFamily(page, {
    mission: {
      childId: "child_1",
      activityId: "think-count-spoons",
      status: "digital_demo",
    },
  });
  await page.goto(L("/child/mission/nature-grow-bean"));
  await expect(page.getByRole("button", { name: /soil or cotton/i })).toHaveCount(0);
  await expect(page).toHaveURL(/think-count-spoons/);
});

test("home next offer does not repeat Look! It grew", async ({ page }) => {
  await seedFamily(page, {
    welcomed: true,
    completions: [
      { id: "done_bean", childId: "child_1", activityId: "nature-grow-bean" },
    ],
  });
  await page.goto(L("/child"));
  await expect(page.getByRole("button", { name: /^yes!$/i })).toBeVisible();
  await expect(page.getByText(/look! it grew/i)).toHaveCount(0);
  await expect(page.getByText(/want to try this/i)).toBeVisible();
});

test("Now YOU try starts Away on the first tap", async ({ page }) => {
  await seedFamily(page, {
    mission: {
      childId: "child_1",
      activityId: "think-footstep-measure",
      status: "digital_demo",
    },
  });
  await page.goto(L("/child/mission/think-footstep-measure"));
  await page.getByRole("button", { name: /what do you notice/i }).click();
  await page.getByRole("button", { name: /now you try/i }).click();
  await expect(page).toHaveURL(/\/away/);
  await expect(page.getByRole("button", { name: /go do it/i })).toBeVisible();
});

test("Keep Going opens the mission on the first tap", async ({ page }) => {
  await seedFamily(page, {
    welcomed: true,
    mission: {
      childId: "child_1",
      activityId: "think-footstep-measure",
      status: "digital_demo",
    },
  });
  await page.goto(L("/child"));
  await page.getByRole("link", { name: /keep going/i }).click();
  await expect(page).toHaveURL(/\/child\/mission\/think-footstep-measure/);
});

test("Go Home confirmation works on the first tap", async ({ page }) => {
  await seedFamily(page, {
    mission: {
      childId: "child_1",
      activityId: "think-footstep-measure",
      status: "digital_demo",
    },
  });
  await page.goto(L("/child/mission/think-footstep-measure"));
  await page.getByRole("link", { name: /home/i }).click();
  const confirm = page.getByRole("button", { name: /^go home$/i });
  await expect(confirm).toBeVisible();
  await confirm.click();
  await expect(page).toHaveURL(/\/en\/child$/);
});

test("double tap on YES still opens one mission", async ({ page }) => {
  await seedFamily(page, {
    welcomed: true,
    children: [{ id: "child_1", nickname: "Lina", age: 6, interests: ["nature"] }],
  });
  await page.goto(L("/child"));
  const yes = page.getByRole("button", { name: /^yes!$/i });
  await expect(yes).toBeVisible();
  const box = await yes.boundingBox();
  expect(box).toBeTruthy();
  await yes.click();
  await page.mouse.click(box!.x + box!.width / 2, box!.y + box!.height / 2);
  await expect(page).toHaveURL(/\/child\/mission\/[^/]+$/);
  await expect(page.getByRole("button", { name: /keep going/i })).toHaveCount(0);
});
