/**
 * One-off capture of README walkthrough stills.
 * Run: npx tsx scripts/capture-readme-screens.ts
 */
import { mkdirSync } from "node:fs";
import { join } from "node:path";
import { chromium, type Page } from "@playwright/test";
import type { LocalStore } from "../src/lib/types";
import { QA_PROFILES } from "../src/shared/testing/qa-profiles";
import { familyStore } from "../tests/e2e/helpers/seed";

const OUT = join(process.cwd(), "docs/readme");
const KEY = "bustan.local.v1";
const BASE = process.env.BASE_URL ?? "http://localhost:3000";

const DESKTOP = { width: 1280, height: 800 };
const PHONE = { width: 390, height: 844 };

function quiet(store: LocalStore): LocalStore {
  return {
    ...store,
    settings: {
      ...store.settings,
      accessibility: {
        ...store.settings.accessibility,
        reducedMotion: true,
        sound: false,
        voice: false,
        ambientSound: false,
      },
    },
  };
}

async function hideChrome(page: Page) {
  await page.addStyleTag({
    content: `
      nextjs-portal, [data-nextjs-toast], [data-next-badge-root] { display: none !important; }
    `,
  });
  await page.evaluate(() => {
    for (const button of document.querySelectorAll("button")) {
      if (button.textContent?.trim() === "QA tools") {
        button.parentElement?.setAttribute("hidden", "");
      }
    }
  });
}

async function shot(page: Page, name: string, fullPage = true) {
  await hideChrome(page);
  await page.waitForTimeout(400);
  await page.screenshot({
    path: join(OUT, `${name}.jpg`),
    type: "jpeg",
    quality: 72,
    fullPage,
    animations: "disabled",
  });
  console.log("wrote", name);
}

async function main() {
  mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch();

  async function visit(
    store: LocalStore | null,
    viewport: { width: number; height: number },
    path: string,
    name: string,
    after?: (page: Page) => Promise<void>,
    fullPage = true,
  ) {
    const context = await browser.newContext({
      viewport,
      deviceScaleFactor: 1,
      reducedMotion: "reduce",
    });
    await context.addInitScript(
      ({ key, json }) => {
        if (json) window.localStorage.setItem(key, json);
        else window.localStorage.removeItem(key);
      },
      { key: KEY, json: store ? JSON.stringify(quiet(store)) : null },
    );
    const page = await context.newPage();
    await page.goto(`${BASE}${path}`, { waitUntil: "networkidle" });
    await page.waitForTimeout(600);
    if (after) await after(page);
    await shot(page, name, fullPage);
    await context.close();
  }

  const firstVisit = familyStore({
    welcomed: false,
    children: [{ id: "child_1", nickname: "Lina", age: 5, interests: ["nature"] }],
  }) as LocalStore;

  const growing = QA_PROFILES.C;
  const parentHome: LocalStore = {
    ...QA_PROFILES.H,
    progress: {
      ...QA_PROFILES.H.progress,
      missions: {
        child_qa_8: {
          lastActiveMissionId: "think-count-spoons",
          missionStatus: "away",
          missionStartedAt: "2026-08-19T10:00:00.000Z",
        },
      },
    },
  };
  const little = QA_PROFILES.B;
  const beanDemo = QA_PROFILES.E;
  const beanAway = QA_PROFILES.F;
  const beanReflect = QA_PROFILES.G;
  const pinFamily = QA_PROFILES.H;
  const onboarding = QA_PROFILES.A;

  await visit(null, DESKTOP, "/en", "01-home-new-family");
  await visit(growing, DESKTOP, "/en", "02-home-returning-family");
  await visit(null, DESKTOP, "/en/parents", "03-parents-create-account");
  await visit(null, DESKTOP, "/en/about", "04-about");
  await visit(null, DESKTOP, "/en/activities", "05-public-activities");
  await visit(null, DESKTOP, "/en/activities/think", "06-public-category-think");
  await visit(null, DESKTOP, "/en/activities/age-3-5", "07-public-ages-3-5");
  await visit(null, DESKTOP, "/en/activities/grow-a-bean", "08-public-grow-a-bean");
  await visit(null, DESKTOP, "/en/guides/screen-free-muslim-kids", "09-public-guide");
  await visit(null, DESKTOP, "/en/ramadan", "10-ramadan");
  await visit(null, DESKTOP, "/en/ramadan/activities", "11-ramadan-activities");
  await visit(null, DESKTOP, "/ar", "12-home-arabic-rtl");
  await visit(null, DESKTOP, "/ko", "44-home-korean");
  await visit(null, DESKTOP, "/zh", "45-home-mandarin");
  await visit(null, DESKTOP, "/ru", "46-home-russian");
  await visit(null, DESKTOP, "/es", "47-home-spanish");

  await visit(onboarding, DESKTOP, "/en/onboarding", "13-onboarding-child");
  await visit(parentHome, DESKTOP, "/en/parents/home", "14-parent-home");
  await visit(growing, DESKTOP, "/en/parents/now", "15-parent-right-now");
  await visit(growing, DESKTOP, "/en/parents/activities", "16-parent-library");
  await visit(
    growing,
    DESKTOP,
    "/en/parents/activities/nature-grow-bean",
    "17-parent-activity-detail",
  );
  await visit(growing, DESKTOP, "/en/parents/garden", "18-parent-garden");
  await visit(growing, DESKTOP, "/en/parents/settings", "19-parent-settings");
  await visit(parentHome, DESKTOP, "/ko/parents/home", "48-parent-home-korean");
  await visit(growing, DESKTOP, "/ko/parents/settings", "49-parent-settings-korean");
  await visit(growing, DESKTOP, "/en/parents/help", "20-parent-help");

  await visit(firstVisit, PHONE, "/en/child", "21-child-first-yes", undefined, false);
  await visit(little, PHONE, "/en/child", "22-child-little-explorer", undefined, false);
  await visit(growing, PHONE, "/en/child", "23-child-growing-explorer", undefined, false);
  await visit(growing, PHONE, "/en/child/garden", "24-child-garden", undefined, false);
  await visit(
    growing,
    PHONE,
    "/en/child/world",
    "25-child-explore-map",
    undefined,
    false,
  );
  await visit(
    growing,
    PHONE,
    "/en/child/place/think",
    "26-child-think-place",
    undefined,
    false,
  );
  await visit(growing, PHONE, "/en/child/bored", "27-child-bored", undefined, false);

  await visit(
    beanDemo,
    PHONE,
    "/en/child/mission/nature-grow-bean",
    "28-play-bean-start",
    undefined,
    false,
  );

  await visit(
    beanDemo,
    PHONE,
    "/en/child/mission/nature-grow-bean",
    "29-play-bean-now-you-try",
    async (page) => {
      async function tap(name: RegExp) {
        await page.getByRole("button", { name }).evaluate((node) => {
          (node as HTMLButtonElement).click();
        });
      }
      await tap(/add the soil/i);
      await page.getByRole("button", { name: /put it in the pot/i }).waitFor();
      await tap(/put it in the pot/i);
      await page
        .getByTestId("play-prompt")
        .filter({ hasText: /tap the bean/i })
        .waitFor({
          timeout: 8000,
        });
      await tap(/add the bean/i);
      await tap(/put it in the pot/i);
      await page
        .getByTestId("play-prompt")
        .filter({ hasText: /tap the water/i })
        .waitFor({
          timeout: 8000,
        });
      await tap(/add the water/i);
      await tap(/put it in the pot/i);
      await page.getByRole("button", { name: /now you try/i }).waitFor({
        timeout: 8000,
      });
    },
    false,
  );

  await visit(
    beanAway,
    PHONE,
    "/en/child/mission/nature-grow-bean/away",
    "30-away-materials",
    undefined,
    false,
  );

  await visit(
    beanAway,
    PHONE,
    "/en/child/mission/nature-grow-bean/away",
    "31-away-waiting",
    async (page) => {
      await page.getByRole("button", { name: /go grow your bean/i }).click();
      await page.waitForTimeout(200);
    },
    false,
  );

  await visit(
    beanAway,
    PHONE,
    "/en/child/mission/nature-grow-bean/away",
    "32-away-im-back",
    async (page) => {
      await page.getByRole("button", { name: /go grow your bean/i }).click();
      await page.getByRole("button", { name: /i.?m back/i }).waitFor({ timeout: 8000 });
    },
    false,
  );

  await visit(
    beanReflect,
    PHONE,
    "/en/child/mission/nature-grow-bean/reflect",
    "33-reflect-faces-draw",
    undefined,
    false,
  );

  await visit(
    beanReflect,
    PHONE,
    "/en/child/mission/nature-grow-bean/reflect",
    "34-growth-reveal",
    async (page) => {
      await page.getByRole("button", { name: /i.?m done/i }).click();
      await page.getByRole("button", { name: /see your garden/i }).waitFor({
        timeout: 8000,
      });
    },
    false,
  );

  await visit(
    growing,
    PHONE,
    "/en/child/mission/think-shadow-shapes",
    "35-play-find-the-shadow",
    undefined,
    false,
  );

  await visit(
    growing,
    PHONE,
    "/en/child/mission/think-count-spoons",
    "36-play-find-the-biggest",
    undefined,
    false,
  );

  await visit(
    growing,
    PHONE,
    "/en/child/mission/build-cardboard-bridge",
    "37-play-build-a-bridge",
    undefined,
    false,
  );

  await visit(
    beanDemo,
    PHONE,
    "/en/child/mission/nature-grow-bean",
    "38-go-home-confirm",
    async (page) => {
      await page.getByRole("link", { name: /home/i }).click();
      await page.getByRole("dialog").waitFor({ timeout: 5000 });
    },
    false,
  );

  await visit(
    little,
    PHONE,
    "/en/child",
    "39-parent-gate-math",
    async (page) => {
      await page.getByRole("button", { name: /parents/i }).click();
      await page.getByText(/what is/i).waitFor({ timeout: 5000 });
    },
    false,
  );

  await visit(
    pinFamily,
    PHONE,
    "/en/child",
    "40-parent-gate-pin",
    async (page) => {
      await page.getByRole("button", { name: /parents/i }).click();
      await page.getByText(/4-digit parent pin/i).waitFor({ timeout: 5000 });
    },
    false,
  );

  await visit(
    beanDemo,
    PHONE,
    "/en/child/mission/think-shadow-shapes",
    "41-mission-resume-redirect",
    async (page) => {
      await page.waitForTimeout(800);
    },
    false,
  );

  const drawerPlay = familyStore({
    children: [{ id: "child_1", nickname: "Yusuf", age: 8, interests: ["build"] }],
    mission: {
      childId: "child_1",
      activityId: "build-organize-drawer",
      status: "digital_demo",
    },
  }) as LocalStore;

  {
    const context = await browser.newContext({
      viewport: PHONE,
      deviceScaleFactor: 1,
      reducedMotion: "reduce",
    });
    await context.addInitScript(
      ({ key, json }) => {
        window.localStorage.setItem(key, json);
      },
      { key: KEY, json: JSON.stringify(quiet(drawerPlay)) },
    );
    const page = await context.newPage();
    await page.goto(`${BASE}/en/child/mission/build-organize-drawer`, {
      waitUntil: "networkidle",
    });
    await page.getByRole("button", { name: /shoes/i }).waitFor({ timeout: 8000 });
    await hideChrome(page);
    await page.waitForTimeout(400);
    await page.screenshot({
      path: join(OUT, "42-mission-path.jpg"),
      type: "jpeg",
      quality: 72,
      clip: { x: 0, y: 0, width: PHONE.width, height: 240 },
      animations: "disabled",
    });
    console.log("wrote", "42-mission-path");

    await page.getByRole("button", { name: /shoes/i }).click();
    await page.getByText(/now tap the bag/i).waitFor({ timeout: 5000 });
    await shot(page, "43-play-life-choice", false);
    await context.close();
  }

  await browser.close();
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
