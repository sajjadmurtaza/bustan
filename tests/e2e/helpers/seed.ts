import type { Page } from "@playwright/test";

export const STORAGE_KEY = "bustan.local.v1";

export type SeedOptions = {
  children?: Array<{
    id: string;
    nickname: string;
    age?: number;
    interests?: string[];
  }>;
  activeChildId?: string;
  welcomed?: boolean;
  mission?: {
    childId: string;
    activityId: string;
    status: "digital_demo" | "away" | "ready_to_reflect" | "completed";
  };
  completions?: Array<{
    id: string;
    childId: string;
    activityId: string;
    completedAt?: string;
    drawingDataUrl?: string;
  }>;
  reducedMotion?: boolean;
  sound?: boolean;
  pin?: string | null;
  justGrew?: {
    activityId: string;
    category: string;
    completionId: string;
    drawingUrl?: string;
  };
};

function childRecord(input: {
  id: string;
  nickname: string;
  age?: number;
  interests?: string[];
}) {
  return {
    id: input.id,
    nickname: input.nickname,
    age: input.age ?? 7,
    avatar: { skin: "warm", hair: "dark", hijab: false },
    interests: input.interests ?? ["think"],
    goals: input.interests ?? ["think"],
    locationPreference: "indoor",
    typicalMinutes: 20,
    availableMaterials: [],
    parentAvailable: true,
  };
}

export function familyStore(options: SeedOptions = {}) {
  const children = (options.children ?? [{ id: "child_1", nickname: "Lina" }]).map(
    childRecord,
  );
  const activeChildId = options.activeChildId ?? children[0]?.id ?? null;
  const missions: Record<string, unknown> = {};
  if (options.mission) {
    missions[options.mission.childId] = {
      lastActiveMissionId: options.mission.activityId,
      missionStatus: options.mission.status,
      missionStartedAt: "2026-08-18T10:00:00.000Z",
    };
  }
  return {
    schemaVersion: 2,
    auth: {
      parent: { id: "parent_1", email: "parent@example.com", passwordHash: "x" },
      sessionParentId: "parent_1",
    },
    family: { children, activeChildId },
    progress: {
      welcomedChildIds:
        options.welcomed === false ? [] : children.map((child) => child.id),
      missions,
      completions: (options.completions ?? []).map((item) => ({
        id: item.id,
        childId: item.childId,
        activityId: item.activityId,
        completedAt: item.completedAt ?? "2026-08-17T00:00:00.000Z",
        outcome: "completed",
        drawingDataUrl: item.drawingDataUrl,
      })),
    },
    settings: {
      parentPin: options.pin ?? null,
      preferredLocale: "en",
      accessibility: {
        reducedMotion: options.reducedMotion ?? false,
        sound: options.sound ?? false,
        voice: false,
        ambientSound: false,
        highContrast: false,
        textScale: "normal",
      },
      screenTimeReminderMinutes: null,
      speechRate: "normal",
    },
  };
}

export async function seedFamily(page: Page, options: SeedOptions = {}) {
  const store = familyStore(options);
  await page.addInitScript(
    ([key, value, justGrew]) => {
      // Seed once per tab so later UI writes survive reload.
      if (window.sessionStorage.getItem("bustan-e2e-seeded") === "1") return;
      for (const stored of Object.keys(window.localStorage)) {
        if (
          stored.startsWith("bustan.plant-bean.") ||
          stored.startsWith("bustan.demo.")
        ) {
          window.localStorage.removeItem(stored);
        }
      }
      window.localStorage.setItem(key, value);
      window.sessionStorage.setItem("bustan-e2e-seeded", "1");
      if (justGrew) {
        window.sessionStorage.setItem("bustan.justGrew", justGrew);
      }
    },
    [
      STORAGE_KEY,
      JSON.stringify(store),
      options.justGrew ? JSON.stringify(options.justGrew) : "",
    ] as const,
  );
}

export async function noHorizontalOverflow(page: Page) {
  return page.evaluate(
    () =>
      document.documentElement.scrollWidth <= document.documentElement.clientWidth + 2,
  );
}
