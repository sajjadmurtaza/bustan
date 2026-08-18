import { expect, test } from "@playwright/test";
import { L } from "./helpers/i18n";

test("homepage explains the product and offers a parent path", async ({ page }) => {
  await page.goto(L("/"));
  await expect(page.getByRole("heading", { name: /grow curious/i })).toBeVisible();
  await expect(page.getByRole("link", { name: /for parents/i })).toHaveCount(1);
  await expect(page.getByRole("link", { name: /start your family/i })).toBeVisible();
  await expect(page.getByRole("link", { name: /start today's adventure/i })).toHaveCount(
    0,
  );
  await expect(page).toHaveTitle(/bustan/i);
  await expect(page.getByRole("heading", { name: /how bustan works/i })).toBeVisible();
  await expect(page.getByText(/five minutes on the screen/i)).toBeVisible();
  await expect(page.getByText(/no long video/i)).toBeVisible();
  await expect(
    page.getByText(/leave the screen and do the real mission/i),
  ).toBeVisible();
  await expect(page.getByRole("heading", { name: /common questions/i })).toBeVisible();
  await page.getByRole("button", { name: /why does bustan send/i }).click();
  await expect(
    page.getByText(/leaving the screen is part of the product/i),
  ).toBeVisible();
});

test("Arabic homepage uses localized activity titles", async ({ page }) => {
  await page.goto("/ar");
  await expect(page.getByRole("heading", { name: /نمِّ الفضول/ })).toBeVisible();
  await expect(page.getByText("Build a Strong Bridge")).toHaveCount(0);
  await expect(page.getByText("ابنِ جسراً متيناً")).toBeVisible();
});

test("homepage garden objects react without leaving the page", async ({ page }) => {
  await page.goto(L("/"));
  await page
    .getByRole("button", { name: /thinking treehouse/i })
    .first()
    .click();
  await page
    .getByRole("button", { name: /deen garden lanterns/i })
    .first()
    .click();
  await page
    .getByRole("button", { name: /creation garden/i })
    .first()
    .click();
  await page
    .getByRole("button", { name: /^a flower$/i })
    .first()
    .click();
  await expect(page).toHaveURL(/\/en\/?$/);
  await expect(page.getByRole("button", { name: /go in/i })).toHaveCount(0);
});

test("homepage has one hero CTA at the review tablet width", async ({ page }) => {
  await page.setViewportSize({ width: 862, height: 877 });
  await page.goto(L("/"));
  await expect(page.getByRole("link", { name: /start your family/i })).toBeVisible();
  await expect(page.getByRole("link", { name: /for parents/i })).toHaveCount(1);
});
