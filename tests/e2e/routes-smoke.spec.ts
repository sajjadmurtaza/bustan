import { expect, test } from "@playwright/test";
import { L } from "./helpers/i18n";
import { noHorizontalOverflow, seedFamily } from "./helpers/seed";

const parentRoutes = [
  "/parents/home",
  "/parents/activities",
  "/parents/activities/nature-grow-bean",
  "/parents/garden",
  "/parents/settings",
  "/parents/now",
  "/parents/help",
];

const childRoutes = [
  "/child",
  "/child/world",
  "/child/place/nature",
  "/child/mission/think-footstep-measure",
  "/child/mission/think-footstep-measure/away",
  "/child/mission/think-footstep-measure/reflect",
  "/child/garden",
  "/child/bored",
];

test("homepage stays readable at 320px width", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto(L("/"));
  await expect(page.getByRole("heading", { name: /grow curious/i })).toBeVisible();
  expect(await noHorizontalOverflow(page)).toBe(true);
});

test("public routes load without page errors", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto(L("/"));
  await expect(page.getByRole("heading", { name: /grow curious/i })).toBeVisible();
  await page.goto(L("/parents"));
  await expect(page.getByRole("heading", { name: /for parents/i })).toBeVisible();
  expect(errors).toEqual([]);
});

test("now page stays up for a 3-year-old", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await seedFamily(page, {
    children: [{ id: "child_1", nickname: "Noor", age: 3, interests: ["nature"] }],
  });
  await page.goto(L("/parents/now"));
  await expect(page.getByText(/something went wrong/i)).toHaveCount(0);
  await expect(
    page.getByRole("heading", { name: /give us something to do/i }),
  ).toBeVisible();
  expect(errors).toEqual([]);
});

test("parent and child primary routes load from seeded state", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await seedFamily(page, {
    mission: {
      childId: "child_1",
      activityId: "think-footstep-measure",
      status: "digital_demo",
    },
  });

  for (const route of [...parentRoutes, ...childRoutes]) {
    await page.goto(L(route));
    await expect(page.locator("body")).toBeVisible();
    await expect(page.getByText(/something went wrong/i)).toHaveCount(0);
    expect(await noHorizontalOverflow(page)).toBe(true);
  }
  expect(errors).toEqual([]);
});

test("safe parent navigation links resolve", async ({ page }) => {
  await seedFamily(page);
  await page.goto(L("/parents/home"));
  await page.getByRole("navigation").getByRole("link", { name: "Library" }).click();
  await expect(page).toHaveURL(/\/parents\/activities/);
  await page
    .getByRole("link", { name: /grow your first bean/i })
    .first()
    .click();
  await expect(page).toHaveURL(/\/parents\/activities\/nature-grow-bean/);
  await page.goBack();
  await expect(page).toHaveURL(/\/parents\/activities/);
});

test("parent chrome stays the same on every parent page", async ({ page }) => {
  await seedFamily(page);
  const labels = ["Home", "Right now", "Library", "Garden", "Settings", "Help"];
  for (const route of ["/parents/home", "/parents/settings", "/parents/help"]) {
    await page.goto(L(route));
    const nav = page.getByRole("navigation", { name: "Parent menu" }).first();
    for (const label of labels) {
      await expect(nav.getByRole("link", { name: label })).toBeVisible();
    }
    await expect(page.getByRole("link", { name: /start lina's bustan/i })).toBeVisible();
  }
});

test("child chrome keeps Home and Parents on a mission", async ({ page }) => {
  await seedFamily(page, {
    mission: {
      childId: "child_1",
      activityId: "think-count-spoons",
      status: "digital_demo",
    },
  });
  await page.goto(L("/child/mission/think-count-spoons"));
  await expect(page.getByRole("link", { name: "Home" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Parents" })).toBeVisible();
  await page.getByRole("link", { name: "Home" }).click();
  await expect(page.getByText(/your adventure will stay here/i)).toBeVisible();
  await page.getByRole("button", { name: "Go Home" }).click();
  await expect(page).toHaveURL(/\/en\/child$/);
  await expect(page.getByRole("heading", { name: /keep going/i })).toBeVisible();
});
