import type { Child, Completion, LocalStore, MissionStatus } from "@/lib/types";
import { emptyStore } from "@/lib/store/migrate";

export const QA_PROFILE_IDS = ["A", "B", "C", "D", "E", "F", "G", "H"] as const;

export type QaProfileId = (typeof QA_PROFILE_IDS)[number];

export const QA_PROFILE_LABELS: Record<QaProfileId, string> = {
  A: "New family",
  B: "Age 5 child",
  C: "Age 8 with garden",
  D: "Multi-child family",
  E: "Active mission (digital_demo)",
  F: "Away mission",
  G: "Ready to reflect",
  H: "Mature local state",
};

const PARENT = {
  id: "parent_qa",
  email: "qa.parent@bustan.local",
  passwordHash: "hqa",
};

function child(input: {
  id: string;
  nickname: string;
  age: number;
  interests: Child["interests"];
  locationPreference?: Child["locationPreference"];
  typicalMinutes?: number;
  hijab?: boolean;
}): Child {
  return {
    id: input.id,
    nickname: input.nickname,
    age: input.age,
    avatar: { skin: "warm", hair: "dark", hijab: input.hijab ?? false },
    interests: input.interests,
    goals: input.interests,
    locationPreference: input.locationPreference ?? "either",
    typicalMinutes: input.typicalMinutes ?? 20,
    availableMaterials: ["paper", "cups", "spoons"],
    parentAvailable: true,
  };
}

function mission(
  activityId: string,
  status: MissionStatus,
  startedAt = "2026-08-18T10:00:00.000Z",
) {
  return {
    lastActiveMissionId: activityId,
    missionStatus: status,
    missionStartedAt: startedAt,
  };
}

function done(
  id: string,
  childId: string,
  activityId: string,
  completedAt: string,
  extra: Partial<Completion> = {},
): Completion {
  return {
    id,
    childId,
    activityId,
    completedAt,
    outcome: "completed",
    enjoyment: "loved",
    ...extra,
  };
}

function withFamily(
  children: Child[],
  activeChildId: string | null,
  extras: Partial<LocalStore> = {},
): LocalStore {
  const base = emptyStore();
  return {
    ...base,
    auth: { parent: PARENT, sessionParentId: PARENT.id },
    family: { children, activeChildId },
    progress: {
      completions: extras.progress?.completions ?? [],
      missions: extras.progress?.missions ?? {},
      welcomedChildIds: extras.progress?.welcomedChildIds ?? children.map((c) => c.id),
    },
    settings: extras.settings ?? base.settings,
  };
}

const lina5 = child({
  id: "child_qa_5",
  nickname: "Lina",
  age: 5,
  interests: ["nature"],
  locationPreference: "indoor",
});

const yusuf8 = child({
  id: "child_qa_8",
  nickname: "Yusuf",
  age: 8,
  interests: ["build", "think"],
  typicalMinutes: 25,
});

const ayla = child({
  id: "child_qa_ayla",
  nickname: "Ayla",
  age: 6,
  interests: ["create", "deen"],
  hijab: true,
});

const yusufGarden = [
  done("done_qa_1", yusuf8.id, "think-count-spoons", "2026-08-01T10:00:00.000Z"),
  done("done_qa_2", yusuf8.id, "think-memory-tray", "2026-08-03T10:00:00.000Z"),
  done("done_qa_3", yusuf8.id, "think-pattern-blocks", "2026-08-05T10:00:00.000Z"),
  done("done_qa_4", yusuf8.id, "build-cardboard-bridge", "2026-08-07T10:00:00.000Z"),
  done("done_qa_5", yusuf8.id, "build-cup-phone", "2026-08-09T10:00:00.000Z"),
  done("done_qa_6", yusuf8.id, "build-tower-challenge", "2026-08-11T10:00:00.000Z"),
];

const mature = [
  ...yusufGarden,
  done("done_qa_7", yusuf8.id, "nature-grow-bean", "2026-07-20T10:00:00.000Z", {
    reflectionText: "The bean looked thirsty, then it stood taller.",
    notes: "He watered it without being asked.",
    difficultyFeedback: "good",
    independence: "independent",
    parentEffort: "easy",
    wouldRepeat: true,
  }),
  done("done_qa_8", yusuf8.id, "nature-cloud-watch", "2026-07-22T10:00:00.000Z"),
  done("done_qa_9", yusuf8.id, "move-balance-line", "2026-07-24T10:00:00.000Z"),
  done("done_qa_10", yusuf8.id, "create-thankful-drawing", "2026-07-28T10:00:00.000Z", {
    reflectionText: "I drew a river that turned into a garden.",
  }),
  done("done_qa_11", yusuf8.id, "deen-kindness-jar", "2026-08-02T10:00:00.000Z"),
  done("done_qa_12", ayla.id, "create-sock-puppet", "2026-08-04T10:00:00.000Z"),
];

export const QA_PROFILES: Record<QaProfileId, LocalStore> = {
  A: withFamily([], null, {
    progress: { completions: [], missions: {}, welcomedChildIds: [] },
  }),
  B: withFamily([lina5], lina5.id),
  C: withFamily([yusuf8], yusuf8.id, {
    progress: { completions: yusufGarden, missions: {}, welcomedChildIds: [yusuf8.id] },
  }),
  D: withFamily([lina5, yusuf8], lina5.id, {
    progress: {
      completions: yusufGarden,
      missions: {},
      welcomedChildIds: [lina5.id, yusuf8.id],
    },
  }),
  E: withFamily([lina5], lina5.id, {
    progress: {
      completions: [],
      missions: { [lina5.id]: mission("nature-grow-bean", "digital_demo") },
      welcomedChildIds: [lina5.id],
    },
  }),
  F: withFamily([lina5], lina5.id, {
    progress: {
      completions: [],
      missions: { [lina5.id]: mission("nature-grow-bean", "away") },
      welcomedChildIds: [lina5.id],
    },
  }),
  G: withFamily([lina5], lina5.id, {
    progress: {
      completions: [],
      missions: { [lina5.id]: mission("nature-grow-bean", "ready_to_reflect") },
      welcomedChildIds: [lina5.id],
    },
  }),
  H: withFamily([yusuf8, ayla], yusuf8.id, {
    progress: {
      completions: mature,
      missions: {},
      welcomedChildIds: [yusuf8.id, ayla.id],
    },
    settings: {
      parentPin: "1357",
      preferredLocale: "en",
      accessibility: {
        reducedMotion: false,
        sound: false,
        voice: false,
        ambientSound: false,
        highContrast: false,
        textScale: "normal",
      },
      screenTimeReminderMinutes: 20,
      speechRate: "normal",
    },
  }),
};

export const STRESS_NICKNAME =
  "Lina-Noor-Samir-the-extraordinarily-curious-explorer-of-creation";

export const STRESS_ARABIC =
  "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ — All praise is for Allah";

export function stressProfile(): LocalStore {
  return withFamily(
    [
      child({
        id: "child_qa_stress",
        nickname: STRESS_NICKNAME,
        age: 7,
        interests: ["think", "build", "nature", "move", "create", "deen"],
      }),
    ],
    "child_qa_stress",
    {
      progress: {
        completions: [
          done(
            "done_stress_1",
            "child_qa_stress",
            "deen-kindness-jar",
            "2026-08-10T10:00:00.000Z",
            {
              reflectionText: `${STRESS_ARABIC}. ${"We noticed so many small kindnesses. ".repeat(8)}`,
            },
          ),
        ],
        missions: {},
        welcomedChildIds: ["child_qa_stress"],
      },
    },
  );
}
