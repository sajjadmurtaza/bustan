import { expect, test } from "@playwright/test";
import { L } from "./helpers/i18n";

test("parent can create a local account, onboard a child, and enter Child Mode", async ({
  page,
}) => {
  await page.goto(L("/"));
  await page
    .getByRole("link", { name: /for parents/i })
    .first()
    .click();
  await expect(page.getByRole("heading", { name: /for parents/i })).toBeVisible();
  await page.getByPlaceholder("Email").fill("parent@example.com");
  await page.getByPlaceholder("Password (6+ characters)").fill("secret1");
  await page.getByRole("button", { name: /continue/i }).click();
  await page.waitForURL(/\/onboarding/);
  await expect(
    page.getByRole("heading", { name: /create a child profile/i }),
  ).toBeVisible();
  await page.getByLabel("Nickname").fill("Lina");
  await page.getByRole("button", { name: /create adventure world/i }).click();
  await expect(page.getByText(/hi lina/i)).toBeVisible();
});

test("first adventure starts a mission from Child Mode", async ({ page }) => {
  await page.goto(L("/"));
  await page
    .getByRole("link", { name: /for parents/i })
    .first()
    .click();
  await page.getByPlaceholder("Email").fill("second@example.com");
  await page.getByPlaceholder("Password (6+ characters)").fill("secret1");
  await page.getByRole("button", { name: /continue/i }).click();
  await page.getByLabel("Nickname").fill("Yusuf");
  await page.getByRole("button", { name: /create adventure world/i }).click();
  await page.getByRole("button", { name: "YES!" }).click();
  await expect(page).toHaveURL(/\/child\/mission\//);
});
