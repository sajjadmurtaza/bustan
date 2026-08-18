import { emptyStore } from "@/lib/store/migrate";
import {
  loadStore,
  saveStore,
  setStoreAdapter,
  localStorageAdapter,
} from "@/lib/store/local-store";
import {
  QA_PROFILE_IDS,
  QA_PROFILES,
  stressProfile,
  type QaProfileId,
} from "@/shared/testing/qa-profiles";

const KEY = "bustan.local.v1";

export function isDevQaEnabled(): boolean {
  return process.env.NODE_ENV === "development";
}

export function listQaProfiles(): QaProfileId[] {
  return [...QA_PROFILE_IDS];
}

export function loadQaProfile(id: QaProfileId) {
  if (typeof localStorage !== "undefined") {
    setStoreAdapter(localStorageAdapter);
  }
  saveStore(QA_PROFILES[id]);
  return loadStore();
}

export function loadStressProfile() {
  if (typeof localStorage !== "undefined") {
    setStoreAdapter(localStorageAdapter);
  }
  saveStore(stressProfile());
  return loadStore();
}

export function clearLocalAppState() {
  if (typeof localStorage !== "undefined") {
    setStoreAdapter(localStorageAdapter);
    localStorage.removeItem(KEY);
  }
  saveStore(emptyStore());
  return loadStore();
}

export function resetGardenProgress() {
  const store = loadStore();
  saveStore({
    ...store,
    progress: { ...store.progress, completions: [] },
  });
  return loadStore();
}

export function simulateActiveMission(
  status: "digital_demo" | "away" | "ready_to_reflect",
  activityId = "nature-grow-bean",
) {
  const store = loadStore();
  const childId = store.family.activeChildId ?? store.family.children[0]?.id;
  if (!childId) return store;
  saveStore({
    ...store,
    progress: {
      ...store.progress,
      missions: {
        ...store.progress.missions,
        [childId]: {
          lastActiveMissionId: activityId,
          missionStatus: status,
          missionStartedAt: "2026-08-18T10:00:00.000Z",
        },
      },
    },
  });
  return loadStore();
}

export function simulateOldSchemaVersion() {
  if (typeof localStorage === "undefined") return;
  const store = loadStore();
  const childId = store.family.activeChildId ?? "child_legacy";
  localStorage.setItem(
    KEY,
    JSON.stringify({
      schemaVersion: 1,
      auth: store.auth,
      family: store.family,
      progress: {
        completions: store.progress.completions,
        welcomedChildIds: store.progress.welcomedChildIds,
        missions: {
          [childId]: {
            lastActiveMissionId: "nature-grow-bean",
            missionStatus: "demo",
            missionStartedAt: "2026-08-18T10:00:00.000Z",
          },
        },
      },
      settings: store.settings,
    }),
  );
}

export function simulateCorruptedPersistedData() {
  if (typeof localStorage === "undefined") return;
  localStorage.setItem(KEY, "{not-json");
}

export function simulateInvalidSchema() {
  if (typeof localStorage === "undefined") return;
  localStorage.setItem(
    KEY,
    JSON.stringify({
      schemaVersion: "nope",
      family: { children: [{ nickname: "Recovered" }], activeChildId: 12 },
    }),
  );
}

export function simulatePartialState() {
  if (typeof localStorage === "undefined") return;
  localStorage.setItem(
    KEY,
    JSON.stringify({
      family: {
        children: [{ id: "child_partial", nickname: "Yusuf", age: 7 }],
        activeChildId: "child_partial",
      },
    }),
  );
}
