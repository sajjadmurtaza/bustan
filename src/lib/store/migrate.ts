import type {
  ActiveMission,
  Child,
  Completion,
  LocalStore,
  MissionStatus,
  ReflectionDraft,
  SettingsState,
} from "@/lib/types";
import { fromLegacyStatus } from "@/domains/missions/model/mission-machine";
import { isSupportedLocale } from "@/i18n/config";
import { CURRENT_SCHEMA_VERSION } from "@/shared/storage/persist.schema";
import { logger } from "@/shared/lib/logger";

function parsePreferredLocale(value: unknown): SettingsState["preferredLocale"] {
  return typeof value === "string" && isSupportedLocale(value) ? value : null;
}

export function emptyStore(): LocalStore {
  return {
    schemaVersion: CURRENT_SCHEMA_VERSION,
    auth: { parent: null, sessionParentId: null },
    family: { children: [], activeChildId: null },
    progress: {
      completions: [],
      missions: {},
      welcomedChildIds: [],
      reflectionDrafts: {},
    },
    settings: {
      parentPin: null,
      preferredLocale: null,
      accessibility: {
        reducedMotion: false,
        sound: true,
        voice: true,
        ambientSound: false,
        highContrast: false,
        textScale: "normal",
      },
      screenTimeReminderMinutes: null,
      speechRate: "normal",
    },
  };
}

function asRecord(value: unknown): Record<string, unknown> | null {
  if (value && typeof value === "object" && !Array.isArray(value)) {
    return value as Record<string, unknown>;
  }
  return null;
}

function recoverChild(raw: unknown): Child | null {
  const rec = asRecord(raw);
  if (!rec) return null;
  if (typeof rec.id !== "string" || !rec.id) return null;
  if (typeof rec.nickname !== "string" || !rec.nickname) return null;
  const avatar = asRecord(rec.avatar);
  return {
    id: rec.id,
    nickname: rec.nickname,
    age: typeof rec.age === "number" ? rec.age : 7,
    avatar: {
      skin: typeof avatar?.skin === "string" ? avatar.skin : "warm",
      hair: typeof avatar?.hair === "string" ? avatar.hair : "dark",
      hijab: typeof avatar?.hijab === "boolean" ? avatar.hijab : false,
    },
    interests: Array.isArray(rec.interests) ? (rec.interests as Child["interests"]) : [],
    goals: Array.isArray(rec.goals) ? (rec.goals as Child["goals"]) : [],
    locationPreference:
      rec.locationPreference === "indoor" ||
      rec.locationPreference === "outdoor" ||
      rec.locationPreference === "either"
        ? rec.locationPreference
        : "either",
    typicalMinutes: typeof rec.typicalMinutes === "number" ? rec.typicalMinutes : 20,
    availableMaterials: Array.isArray(rec.availableMaterials)
      ? (rec.availableMaterials as string[])
      : [],
    parentAvailable:
      typeof rec.parentAvailable === "boolean" ? rec.parentAvailable : true,
  };
}

function recoverChildren(raw: unknown): Child[] {
  if (!Array.isArray(raw)) return [];
  return raw.flatMap((item) => {
    const child = recoverChild(item);
    return child ? [child] : [];
  });
}

function recoverCompletions(raw: unknown): Completion[] {
  if (!Array.isArray(raw)) return [];
  return raw.flatMap((item) => {
    const rec = asRecord(item);
    if (!rec) return [];
    if (typeof rec.id !== "string" || typeof rec.childId !== "string") return [];
    if (typeof rec.activityId !== "string") return [];
    return [
      {
        id: rec.id,
        childId: rec.childId,
        activityId: rec.activityId,
        completedAt:
          typeof rec.completedAt === "string"
            ? rec.completedAt
            : "2026-01-01T00:00:00.000Z",
        outcome: rec.outcome === "not_completed" ? "not_completed" : "completed",
        enjoyment: rec.enjoyment as Completion["enjoyment"],
        difficultyFeedback: rec.difficultyFeedback as Completion["difficultyFeedback"],
        independence: rec.independence as Completion["independence"],
        parentEffort: rec.parentEffort as Completion["parentEffort"],
        wouldRepeat: typeof rec.wouldRepeat === "boolean" ? rec.wouldRepeat : undefined,
        notes: typeof rec.notes === "string" ? rec.notes : undefined,
        reflectionText:
          typeof rec.reflectionText === "string" ? rec.reflectionText : undefined,
        reflectionEmoji:
          typeof rec.reflectionEmoji === "string" ? rec.reflectionEmoji : undefined,
        drawingDataUrl:
          typeof rec.drawingDataUrl === "string" ? rec.drawingDataUrl : undefined,
      } satisfies Completion,
    ];
  });
}

function migrateMissions(raw: unknown): Record<string, ActiveMission> {
  const rec = asRecord(raw);
  if (!rec) return {};
  const next: Record<string, ActiveMission> = {};
  for (const [childId, mission] of Object.entries(rec)) {
    const item = asRecord(mission);
    if (!item) continue;
    next[childId] = {
      lastActiveMissionId:
        typeof item.lastActiveMissionId === "string" ? item.lastActiveMissionId : null,
      missionStatus: item.missionStatus
        ? (fromLegacyStatus(String(item.missionStatus)) as MissionStatus)
        : null,
      missionStartedAt:
        typeof item.missionStartedAt === "string" ? item.missionStartedAt : null,
      demoReady: item.demoReady === true,
      awayStartedAt:
        typeof item.awayStartedAt === "string" &&
        Number.isFinite(Date.parse(item.awayStartedAt))
          ? item.awayStartedAt
          : undefined,
    };
  }
  return next;
}

function migrateReflectionDrafts(raw: unknown): Record<string, ReflectionDraft> {
  const rec = asRecord(raw);
  if (!rec) return {};
  const next: Record<string, ReflectionDraft> = {};
  for (const [childId, draft] of Object.entries(rec)) {
    const item = asRecord(draft);
    if (!item || typeof item.activityId !== "string") continue;
    const enjoyment = item.enjoyment;
    if (enjoyment !== "loved" && enjoyment !== "okay" && enjoyment !== "did_not_enjoy") {
      continue;
    }
    next[childId] = {
      childId,
      activityId: item.activityId,
      enjoyment,
      drawingDataUrl:
        typeof item.drawingDataUrl === "string" ? item.drawingDataUrl : undefined,
    };
  }
  return next;
}

export function migrateStore(raw: unknown): LocalStore {
  const fresh = emptyStore();
  if (raw == null) return fresh;
  if (typeof raw !== "object") {
    logger.warn("Persisted state failed validation; using a fresh store.");
    return fresh;
  }
  const data = raw as Record<string, unknown>;
  const family = asRecord(data.family);
  const auth = asRecord(data.auth);
  const progress = asRecord(data.progress);
  const settings = asRecord(data.settings);
  const accessibility = asRecord(settings?.accessibility);
  const priorVersion =
    typeof data.schemaVersion === "number" && Number.isFinite(data.schemaVersion)
      ? data.schemaVersion
      : 0;
  const enableChildAudio = priorVersion < 4;
  const children = recoverChildren(family?.children);
  const activeChildId =
    typeof family?.activeChildId === "string" &&
    children.some((child) => child.id === family.activeChildId)
      ? family.activeChildId
      : (children[0]?.id ?? null);
  const parent = asRecord(auth?.parent);

  return {
    schemaVersion: CURRENT_SCHEMA_VERSION,
    auth: {
      parent:
        parent && typeof parent.id === "string" && typeof parent.email === "string"
          ? {
              id: parent.id,
              email: parent.email,
              passwordHash:
                typeof parent.passwordHash === "string" ? parent.passwordHash : "",
            }
          : null,
      sessionParentId:
        parent && typeof parent.id === "string" && typeof parent.email === "string"
          ? parent.id
          : null,
    },
    family: { children, activeChildId },
    progress: {
      completions: recoverCompletions(progress?.completions),
      missions: migrateMissions(progress?.missions),
      welcomedChildIds: Array.isArray(progress?.welcomedChildIds)
        ? progress.welcomedChildIds.filter((id): id is string => typeof id === "string")
        : [],
      reflectionDrafts: migrateReflectionDrafts(progress?.reflectionDrafts),
    },
    settings: {
      parentPin: typeof settings?.parentPin === "string" ? settings.parentPin : null,
      preferredLocale: parsePreferredLocale(settings?.preferredLocale),
      accessibility: {
        ...fresh.settings.accessibility,
        reducedMotion:
          typeof accessibility?.reducedMotion === "boolean"
            ? accessibility.reducedMotion
            : fresh.settings.accessibility.reducedMotion,
        sound: enableChildAudio
          ? true
          : typeof accessibility?.sound === "boolean"
            ? accessibility.sound
            : fresh.settings.accessibility.sound,
        voice: enableChildAudio
          ? true
          : typeof accessibility?.voice === "boolean"
            ? accessibility.voice
            : fresh.settings.accessibility.voice,
        ambientSound:
          typeof accessibility?.ambientSound === "boolean"
            ? accessibility.ambientSound
            : fresh.settings.accessibility.ambientSound,
        highContrast:
          typeof accessibility?.highContrast === "boolean"
            ? accessibility.highContrast
            : fresh.settings.accessibility.highContrast,
        textScale: accessibility?.textScale === "large" ? "large" : "normal",
      },
      screenTimeReminderMinutes:
        typeof settings?.screenTimeReminderMinutes === "number"
          ? settings.screenTimeReminderMinutes
          : null,
      speechRate: settings?.speechRate === "slower" ? "slower" : "normal",
    },
  };
}
